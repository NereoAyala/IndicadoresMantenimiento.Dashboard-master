import React, { useEffect, useState } from 'react'
import ProgressBar from '../progressBar/ProgressBar';
import { useGlobalContext } from '../global/GlobalContext';
const ParqueMaquina = () => {
    const { BASE_URL_JAVA } = useGlobalContext()
    const [totales, setTotales] = useState("")

    const traerParque = async () => {

        try {
            const response = await fetch(`${BASE_URL_JAVA}/maq/pm`, {
                method: "GET",
                headers: { "Content-Type": "application/json" }
            })
            if (!response.ok) { throw new Error(`error de http: ${response.status}`) }
            const result = await response.json()

            if (result.status === 200) {
                setTotales(result.objetoDto)
            }
        } catch {
            console.log("error")
        }
    }


    useEffect(() => {
        traerParque()
    }, [])

        useEffect(() => {
            const interval = setInterval(() => {
                traerParque()();
            }, 1 * 60 * 60 * 1000);
            return () => clearInterval(interval);
        }, [])


    return (
        <div className="container" style={{ backgroundColor: "rgba(131, 134, 185, 1)" , width:"18%"}}>
            <p className="titulo">Parque Maquinas</p>
            <span className="total" ></span>
            <p>Total Maq.: {totales.cantidadMaquinas}</p>
            <p>Disponibles: {totales.cantidadDisponibles}</p>
            <p>No Disponibles: {totales.cantidadNoDisponibles}</p>
            <ProgressBar porcentaje={(totales.cantidadDisponibles * 100) / totales.cantidadDisponibles} color={"rgba(41, 1, 184, 1)"} />
        </div>

    )
}

export default ParqueMaquina;



