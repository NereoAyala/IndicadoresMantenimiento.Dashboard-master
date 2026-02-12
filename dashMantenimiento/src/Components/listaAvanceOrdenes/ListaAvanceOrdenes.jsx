import React, { useEffect, useState, useRef } from "react";
import './ListaAvanceOrdenes.css'
import { useGlobalContext } from "../global/GlobalContext";

function ListaAvanceOrdenes() {
  const { BASE_URL_JAVA} = useGlobalContext();
  const [respuesta, setRespuesta] = useState({ listado: [], pedidos: [] })
  const [currentPage, setCurrentPage] = useState({ listado: 0 });
  const itemsPerPage = { listado: 11 };
  const [mostrarModal, setMostrarModal] = useState(false)
  const [observaciones, setObservaciones] = useState({})

  const traerListado = async () => {
    try {
      const response = await fetch(`${BASE_URL_JAVA}/listoma/todos`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      });
      if (!response.ok) { throw new Error(`HTTP error! Status: ${response.status}`) };
      const data = await response.json();
      if (data.status === 200) {
        setRespuesta((prevState) => ({ ...prevState, listado: data.objetoDto }));
      };
    } catch (error) {
      console.log(error)
    };
  };

  useEffect(() => {
    traerListado();
    const interval = setInterval(() => {
      traerListado();
    }, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPage((prevPage) => ({ ...prevPage, listado: prevPage.listado + 1 >= Math.ceil(respuesta.listado.length / itemsPerPage.listado) ? 0 : prevPage.listado + 1 }));
    }, 10000);
    return () => clearInterval(interval);
  }, [respuesta.listado]);

  const currentData = respuesta.listado.slice(
    currentPage.listado * itemsPerPage.listado,
    currentPage.listado * itemsPerPage.listado + itemsPerPage.listado
  );

  const limpiarModal = () => {
    setMostrarModal(false)
  }

  const mostrarObservaciones = (param) => {
    setObservaciones(param)
    setMostrarModal(true)
  }
  return (
    <>
      <div className="ListaAvanceOrdenes" style={{ height: "60%", overflow: "auto" }}>
        <table className="tablaAvance">
          <thead>
            <tr><th colSpan={6} className="tituloHead">Listado de Ordenes de Mantenimiento Activas o Procesadas</th></tr>
            <tr><th className="otop">OM</th><th>Maquina</th><th>Tipo</th><th className="avanceCT">% Avance (T)</th></tr>
          </thead>
          <tbody>
            {(Array.isArray(respuesta.listado) && currentData.length > 0) ? (
              currentData.map((item, index) => (
                <tr key={index} className={item.activa ? "activaVerde" : ""} onClick={() => mostrarObservaciones(item)}>
                  <td className="otop">{item.ordenMantenimiento} </td>

                  <td className="nombre">{item.maquina}</td>
                  <td className="nombre">{item.tipoMantenimiento}</td>
                  <td className="avanceCT">
                    {item.tipoMantenimiento === "Correctivo" ? "No aplica" :
                      <div className="porcentaje">
                        <div className={item.avanceTiempo > 0 ? "barra0" : "barra"}></div>
                        <div className={item.avanceTiempo >= 20 ? "barra1" : "barra"}></div>
                        <div className={item.avanceTiempo >= 40 ? "barra2" : "barra"}></div>
                        <div className={item.avanceTiempo >= 60 ? "barra3" : "barra"}></div>
                        <div className={item.avanceTiempo >= 70 ? "barra4" : "barra"}></div>
                        <div className={item.avanceTiempo >= 85 ? "barra5" : "barra"}></div>
                        <div className={item.avanceTiempo > 95 ? "barra6" : "barra"}></div>
                        &nbsp;{Math.trunc(item.avanceTiempo)}%
                      </div>
                    }
                  </td>
                </tr>
              ))
            ) : <tr><td colSpan={6}>No hay datos disponibles</td></tr>
            }
          </tbody>
        </table>
      </div>
      <div className="paginado" >Página {(Math.ceil(respuesta.listado.length / itemsPerPage.listado) == 0) ? "0" : currentPage.listado + 1} de {Math.ceil(respuesta.listado.length / itemsPerPage.listado)}</div>
      {mostrarModal &&
        <div className='modal-overlay'>
          <h3>{observaciones.maquina}</h3>
          <div className='modal-content'>
            {observaciones.descripcion}
          </div>
          <button className='botonGeneral' onClick={() => limpiarModal()}> Cerrar</button>
        </div>}




    </>
  );
}

export default ListaAvanceOrdenes;