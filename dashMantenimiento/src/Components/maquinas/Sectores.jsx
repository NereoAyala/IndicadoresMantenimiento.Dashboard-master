import React, { useState, useEffect } from "react";
import { useGlobalContext } from "../global/GlobalContext";
import './sectores.css';
import Card from "../cards/Card";

const Sectores = () => {
  const { BASE_URL_JAVA } = useGlobalContext();
  const [sectoresConMaquinas, setSectoresConMaquinas] = useState([]);
  const [activoIndex, setActivoIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const TIME_CHANGE = 10000;
  const CARDS_PER_PAGE = 12;

  // Traer sectores
  const traerSectoresYMaquinas = async () => {
    try {
      const responseSectores = await fetch(`${BASE_URL_JAVA}/sectores/todos`, {
        method: "GET",
        headers: { "Content-Type": "application/json" }
      });
      if (!responseSectores.ok) throw new Error(`Error HTTP sectores: ${responseSectores.status}`);
      const resultSectores = await responseSectores.json();

      if (resultSectores.status === 200) {
        const sectoresFiltrados = resultSectores.objetoDto.filter(s => s.codigoSector !== "0");

        // Por cada sector traer sus máquinas
        const sectoresConMaquinasPromises = sectoresFiltrados.map(async (sector) => {
          const resMaq = await fetch(`${BASE_URL_JAVA}/maq/${sector.id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" }
          });
          if (!resMaq.ok) throw new Error(`Error HTTP máquinas sector ${sector.id}: ${resMaq.status}`);
          const resJson = await resMaq.json();
          if (resJson.status === 200) {
            return {
              idSector: sector.id,
              nombreSector: sector.nombreSector,
              maquinas: resJson.objetoDto || []
            };
          }
          return {
            idSector: sector.id,
            nombreSector: sector.nombreSector,
            maquinas: []
          };
        });

        const sectoresConMaquinasResult = await Promise.all(sectoresConMaquinasPromises);
        setSectoresConMaquinas(sectoresConMaquinasResult);
        setActivoIndex(0);
        setPageIndex(0);
      }
    } catch (error) {
      console.error("Error trayendo sectores y máquinas:", error);
    }
  };

  useEffect(() => {
    traerSectoresYMaquinas();
  }, []);

  // Calculo total páginas para sector activo
  const totalPages = sectoresConMaquinas.length > 0
    ? Math.max(1, Math.ceil(sectoresConMaquinas[activoIndex].maquinas.length / CARDS_PER_PAGE))
    : 1;

  // Intervalo para paginar y cambiar sector automáticamente
  useEffect(() => {
    if (sectoresConMaquinas.length === 0 || isPaused) return;

    const intervalo = setInterval(() => {
      setPageIndex(prevPage => {
        const nextPage = prevPage + 1;
        if (nextPage < totalPages) {
          return nextPage;
        } else {
          setActivoIndex(prevSector => (prevSector + 1) % sectoresConMaquinas.length);
          return 0;
        }
      });
    }, TIME_CHANGE);

    return () => clearInterval(intervalo);
  }, [sectoresConMaquinas, totalPages, isPaused]);

  // Cuando cambia sector activo, resetear página
  useEffect(() => {
    setPageIndex(0);
  }, [activoIndex]);

  return (
    <div className="sectores">
      <div className="seleccionar">
        <div className="selectorBotones">
          {sectoresConMaquinas.map((sector, index) => (
            <span
              key={sector.idSector}
              className={index === activoIndex ? "comoBoton marcado" : "comoBoton"}
              onClick={() => {
                setActivoIndex(index);
                setPageIndex(0);
                setIsPaused(true);
              }}
            >
              {sector.nombreSector.slice(0, 30)}
            </span>
          ))}
        </div>
        <div className="selectorControles">
          <button
            type="button"
            className={isPaused ? "btnControl reanudar" : "btnControl pausar"}
            onClick={() => setIsPaused(prev => !prev)}
          >
            {isPaused ? "Reanudar" : "Pausar"}
          </button>
        </div>
      </div>

      <div className="cardsMaquinas">
        {sectoresConMaquinas.length > 0 &&
          sectoresConMaquinas[activoIndex].maquinas
            .slice(pageIndex * CARDS_PER_PAGE, pageIndex * CARDS_PER_PAGE + CARDS_PER_PAGE)
            .map((m) => (
              <div key={m.id}>
                <Card maquina={m} />
              </div>
            ))}
      </div>

      {totalPages >= 1 && (
        <div className="paginadorWrap">
          <p className="paginadorTextoInfo">
            Página {pageIndex + 1} de {totalPages}{isPaused ? " (Pausado)" : ""}
          </p>
          <div className="paginadorBottom">
            <button
              type="button"
              className="btnControl nav"
              onClick={() => {
                setPageIndex(prev => (prev - 1 + totalPages) % totalPages);
                setIsPaused(true);
              }}
              disabled={totalPages <= 1}
            >
              Anterior
            </button>
            <button
              type="button"
              className="btnControl nav"
              onClick={() => {
                setPageIndex(prev => (prev + 1) % totalPages);
                setIsPaused(true);
              }}
              disabled={totalPages <= 1}
            >
              Siguiente
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sectores;