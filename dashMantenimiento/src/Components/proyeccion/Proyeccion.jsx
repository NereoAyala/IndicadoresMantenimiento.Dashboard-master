import React, { useEffect, useState } from "react";
import { useGlobalContext } from "../global/GlobalContext";
import './Proyeccion.css'
import ReactApexChart from "react-apexcharts";
import Swal from "sweetalert2";


const Proyeccion = () => {
  const { BASE_URL_JAVA } = useGlobalContext()
  const [detalle, setDetalle] = useState([])
  const [porDia, setPorDia] = useState([])
  const [total, setTotal] = useState("")
  const [modalAbierto, setModalAbierto] = useState(false);
  const [infoSeleccionada, setInfoSeleccionada] = useState({ categoria: '', valor: 0 });

  const [grafico, setGrafico] = useState({
    series: [],
    options: {
      chart: {
        width: '100%',
        height: '100%',
        fontSize: '12px',
        type: 'bar',
        events: {
          click: function (event, chartContext, config) {
            const index = config.dataPointIndex;
            if (index === -1) return;
            const categoria = chartContext.w.config.xaxis.categories[index];
            const valor = chartContext.w.config.series[0].data[index];
            manejarClick(categoria, valor);
          }
        }
      },
      colors: ["#0019faff", "#0019faff", "#0019faff", "#0019faff", "#0019faff", "#0019faff", "#0019faff"],
      plotOptions: {
        bar: {
          columnWidth: '75%',
          distributed: true,
          dataLabels: {
            enabled: true,
            style: {
              fontSize: '12px'
            }
          },
        },

      },
      dataLabels: {
        enabled: true,
        style: {
          fontSize: '12px'
        }
      },
      legend: {
        show: false,
        style: {
          fontSize: '12px'
        }

      },
      grid: {
        show: false,
      },
      yaxis: {
        labels: false,
        style: {
          fontSize: '12px'
        }
      },
      xaxis: {
        categories: [],
        labels: {
          style: {
            colors: ["white", "white", "white", "white", "white", "white", "white"],
            fontSize: '12px'
          }
        }

      },
      fill: {
        type: 'gradient',
        gradient: {
          shade: 'light',
          type: "vertical",
          shadeIntensity: 0.5,
          gradientToColors: ['#4a90e2', '#4a90e2', '#4a90e2', '#4a90e2', '#4a90e2', '#4a90e2', '#4a90e2'],
          inverseColors: false,
          opacityFrom: 1,
          opacityTo: 1,
          stops: [0, 100]
        }
      }
    },
  });

  const traerMantenimientos = async () => {
    try {
      const response = await fetch(`${BASE_URL_JAVA}/mp/proximos`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      })
      if (!response.ok) { throw new Error(`Error de http: ${response.status}`) }
      const result = await response.json()
      if (result.status === 200) {
        setTotal(result.objetoDto.total)
        setPorDia(result.objetoDto.porDia)
        setDetalle(result.objetoDto.detallePorDia)
      }
    } catch {
      console.log("error")
    }
  }

  const manejarClick = (categoria, valor) => {
    setInfoSeleccionada({ categoria, valor });
  };

useEffect(() => {
  if (infoSeleccionada.categoria) {
    mostrarModalDetalle();
  }
}, [infoSeleccionada]);

  const mostrarModalDetalle = () => {
  const contenido = detalle[`${getTodayDate()}${infoSeleccionada.categoria}`].map(item => `<p>${item.maquina}</p>`).join('');
  Swal.fire({
    title: 'Detalles',
    html: contenido,
    width: 400,
    background: 'white',
    color: 'black',
    confirmButtonText: 'Cerrar',
    scrollbarPadding: false,
    customClass: {
      popup: 'mi-modal-detalle'
    }
  });
};

  const getTodayDate = () => {
    const today = new Date();
    const year = today.getFullYear();
    return `${year}-`;
  };

  useEffect(() => {

    traerMantenimientos()
    const categories = Object.keys(porDia).map(fecha => fecha.slice(5, 10));
    const data = Object.values(porDia);

    setGrafico(prev => ({
      series: [{ data }],
      options: {
        ...prev.options,
        xaxis: {
          ...prev.options.xaxis,
          categories,
        },
      }
    }));



  }, [total]);

  useEffect(() => {
    const interval = setInterval(() => {
      traerMantenimientos()
      const categories = Object.keys(porDia).map(fecha => fecha.slice(5, 10));
      const data = Object.values(porDia);

      setGrafico(prev => ({
        series: [{ data }],
        options: {
          ...prev.options,
          xaxis: {
            ...prev.options.xaxis,
            categories,
          }
        }
      }));
    }, 8 * 60 * 60 * 1000);

    return () => clearInterval(interval);

  }, []);


  return (

    <div className="proyeccion" style={{ backgroundColor: "rgba(131, 154, 185, 1)" }}>
      <p className="titulo">Proyeccion De Mantenimientos para los proximos 7 dias</p>
      <div className="containerProyeccion">

        <div className="totales">
          <p>Total:</p>
          <span className="total" >{total}</span>

        </div>
        <div style={{ width: "80%", maxWidth: "100%" }}>
          <ReactApexChart
            options={grafico.options}
            series={grafico.series}
            type="bar"
            height="90%"
          />
        </div>
      </div>

    </div>


  )
}

export default Proyeccion;