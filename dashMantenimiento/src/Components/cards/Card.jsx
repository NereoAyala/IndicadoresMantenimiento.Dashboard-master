import React, { } from "react"
import './Card.css'


const Card = ({ maquina }) => {

    return (
        <div className="card">
            <div className="nombreYTotal">
                <p>{maquina.nombreMaquina.slice(0, 9)}</p>
                <p>Uso: {maquina.totalTiempo >0? (((maquina.minutosActiva/60) * 100 )/ maquina.totalTiempo).toFixed(0): 0} %</p>
            </div>
            <div className={maquina.enMantenimiento === 3 ? "maquina preventivo" : maquina.enMantenimiento === 18 ? "maquina correctivo" : "maquina"}>
                <div className="row">
                    <p>P : {maquina.minutosDeMant >60? String((maquina.minutosDeMant/60).toFixed(0)).padStart(2, "0")+ " h":String(maquina.minutosDeMant).padStart(2, "0")+ " m" } </p>
                </div>
                <div className="row">
                    <p>A : {maquina.minutosActiva> 60? String((maquina.minutosActiva/60).toFixed(0)).padStart(2,"0")+ " h": String(maquina.minutosActiva).padStart(2,"0")+ " m"}</p>
                </div>
                <div className="row">
                    <p>D : {String(maquina.totalTiempo).padStart(2,"0")} h</p>
                </div>

            </div>
           
        </div>


    )
}

export default Card;