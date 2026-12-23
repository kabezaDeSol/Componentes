import { useState } from "react"

export default function Contador(){
    const contadorState = useState(0)
    const valorContador = contadorState[0]
    const setContador = contadorState[1]
    function incrementar(){
        setContador(valorContador + 1)
    }
    function decrementar(){
        if(valorContador > 0){
            setContador(valorContador - 1)
        }
        
    }
    return (
        <div>
            <button onClick={decrementar}>-</button><span>{valorContador}</span>
            <button onClick={incrementar}>+</button>
        </div>
    )
}