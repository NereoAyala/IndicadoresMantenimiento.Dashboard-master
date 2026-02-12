import React, { useState, useEffect } from "react";
import { useGlobalContext } from "../global/GlobalContext";
import './TotalesMantenimientos.css'
import ProgressBar from "../progressBar/ProgressBar";

const TotalesMantenimientos = () => {
    const { BASE_URL_JAVA } = useGlobalContext()
    const [mantenimientos, setMantenimientos] = useState("")

    const traerTotalesMantenimiento = async () => {
        try {
            const response = await fetch(`${BASE_URL_JAVA}/regman/totales`, {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })
            if (!response.ok) { throw new Error(`Error http: ${response.status}`) }

            const result = await response.json()
            if (result.status === 200) {
                setMantenimientos(result.objetoDto)
            }
        } catch {
            console.log("error")
        }
    }

    useEffect(() => {
        traerTotalesMantenimiento()
        const interval = setInterval(() => {
            traerTotalesMantenimiento();
        }, 15 * 60 * 1000);
        return () => clearInterval(interval);
    }, [])

    return (
        <div className="totalesMantenimientos">
            <div className="container">
                <p className="titulo">Mant. Totales</p>
                <span className="total">{mantenimientos.avanceCantCerradas}/{mantenimientos.totalMant} </span>
                <p>Cerrados: {mantenimientos.avancePorcentaje} %</p>
                <ProgressBar porcentaje={mantenimientos.avancePorcentaje} color={"rgb(211, 3, 183)"} />
            </div>

            <div className="container" style={{ backgroundColor: "rgba(197, 121, 86, 1)" }}>
                <p className="titulo">Preventivos</p>
                <span className="total" >{mantenimientos.cantPrevCerradas}/{mantenimientos.cantPreventivas}</span>
                <p>Cerrados: {mantenimientos.avancePorcentajePrev} %</p>
                <ProgressBar porcentaje={mantenimientos.avancePorcentajePrev} color={"rgba(211, 69, 3, 1)"} />
            </div>
            <div className="container" style={{ backgroundColor: "rgba(131, 185, 133, 1)" }}>
                <p className="titulo">Correctivos</p>
                <span className="total" >{mantenimientos.cantCorrCerradas}/{mantenimientos.cantCorrectivas}</span>
                <p>Cerrados: {mantenimientos.avanceProcentajeCorr}% </p>
                <ProgressBar porcentaje={mantenimientos.avanceProcentajeCorr} color={"rgba(10, 211, 3, 1)"} />
            </div>

        </div>
    )
}


export default TotalesMantenimientos;