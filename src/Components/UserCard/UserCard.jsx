import React from "react"

export default function UserCard({usuario, eliminarUsuarioPorId, toggleSeleccionUsuarioPorId}){
    return (
           <div>
        <h2>Nombre: {usuario.nombre}</h2>
        <div>Email: {usuario.email}</div>
        <div>Acciones: <button onClick={()=>eliminarUsuarioPorId(usuario.id)}>Eliminar Usuario</button>
        {
          usuario.seleccionado
          ? <button onClick={()=>toggleSeleccionUsuarioPorId(usuario.id)}>Quitar Seleccion</button>
          : <button onClick={()=>toggleSeleccionUsuarioPorId(usuario.id)}>Seleccionar</button>
        }
        <input type="checkbox" checked={usuario.seleccionado} onChange={()=>toggleSeleccionUsuarioPorId(usuario.id)} />

        </div>
      </div>
    )
}
