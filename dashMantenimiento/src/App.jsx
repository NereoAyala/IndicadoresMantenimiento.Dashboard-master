import React from 'react'
import './App.css'
import ListaAvanceOrdenes from './Components/listaAvanceOrdenes/ListaAvanceOrdenes'
import TotalesMantenimientos from './Components/totalesMantenimientos/TotalesMantenimientos'
import Sectores from './Components/maquinas/Sectores'
import Proyeccion from './Components/proyeccion/Proyeccion'
import ParqueMaquina from './Components/parqueMaquina/ParqueMaquina'
import AfectadasPorDia from './Components/parqueMaquina/AfectadasPorDia'

function App() {

    return (
        <div className='principal'>
            <div className="columna1">
                <div className='compListaAvenceOrdenes'>
                    <div className='compListado'>
                    <ListaAvanceOrdenes />

                    </div>
                    <div className='compTotales'>
                    <TotalesMantenimientos />

                    </div>
                </div>
                <div className='divIndicadores'>
                    <Proyeccion />
                </div>
            </div>
            <div className="columna2">

                <div className='compSectores'><Sectores /></div>
                <div className='compParqueMaquina'> 
                    <ParqueMaquina/>
                    <AfectadasPorDia/>
                
                </div>
            </div>
        </div>
    )
}

export default App
