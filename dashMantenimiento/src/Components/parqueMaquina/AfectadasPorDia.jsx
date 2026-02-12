import React, { useEffect, useState } from "react";
import { useGlobalContext } from "../global/GlobalContext";
import './AfectadasPorDia.css'
import ScrollAutomatico from "../scroolAutomatico/ScrollAutomatico";


const AfectadasPorDia = () => {
    const { BASE_URL_JAVA } = useGlobalContext()
    const [detalle, setDetalle] = useState([])

    const traerMantenimientos = async () => {
        try {
            const response = await fetch(`${BASE_URL_JAVA}/mp/proximos`, {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })
            if (!response.ok) { throw new Error(`Error de http: ${response.status}`) }
            const result = await response.json()
            if (result.status === 200) {
                setDetalle(result.objetoDto.detallePorDia)
            }
        } catch {
            console.log("error")
        }
    }


    const nombreDiaSemana = (fechaISO) => {
        const [year, month, day] = fechaISO.split("-").map(Number);
        // Crear fecha con mes-1 porque en JS enero es 0
        const date = new Date(year, month - 1, day);
        return date.toLocaleDateString("es-AR", { weekday: "long" });
    };

    const fechasOrdenadas = Object.keys(detalle).sort();

    useEffect(() => {
        traerMantenimientos()
    }, [])
    return (

        <div className="containerAFE" style={{ backgroundColor: "rgba(131, 134, 185, 1)", width: "70%" }}>
            <p className="titulo">Maquinas Afectadas a mantenimientos x dia</p>
    
                <ScrollAutomatico
                    items={fechasOrdenadas.map((fecha) => (
                        <div key={fecha}>
                            <p className="titulo">
                                {nombreDiaSemana(fecha).charAt(0).toUpperCase() +
                                    nombreDiaSemana(fecha).slice(1)}{" "}
                                - {fecha}
                            </p>
                            <ul>
                                {detalle[fecha].map(({ maquina, duracionEstimada }, idx) => (
                                    <li key={idx}>
                                        <strong>{maquina}</strong> - Duración estimada: {duracionEstimada}{" "}
                                        minutos
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                />

        </div>


    )
}

export default AfectadasPorDia;