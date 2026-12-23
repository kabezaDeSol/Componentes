  import { useState } from "react"
  function useUsersList(){
    const usuarios_Inicial = [
    {
      id: 1,
      nombre: 'Hugo Bacigalupo',
      email: 'hugomartin@gamil.com',
      seleccionado: true
    },
    {
      id: 2,
      nombre: 'pepe',
      email: 'pepe_rodriguez@gamil.com',
      seleccionado: false
    },
    {
      id: 3,
      nombre: 'federico perozzi',
      email: 'fperozzi@gamil.com',
      seleccionado: true
    },
    {
      id: 4,
      nombre: 'pablo',
      email: 'pablo_ramirez@gamil.com',
      seleccionado: false
    },
    {
      id: 5,
      nombre: 'samira',
      email: 'puppy654@gamil.com',
      seleccionado: true
    }
  ]
  const usuariosState = useState(usuarios_Inicial)
  const usuarios = usuariosState[0]
  const setUsers = usuariosState[1]

  function eliminarUsuarioPorId(idUser){
    const usuario_cloned = [...usuarios]
    for(const usuario of usuario_cloned){
      if(idUser === usuario.id){
        const indice = usuario_cloned.indexOf(usuario)
        usuario_cloned.splice(indice,1)
        setUsers(usuario_cloned)
        return
      }

    }
  }
  function toggleSeleccionUsuarioPorId(idUser){
    const user_cloned = [...usuarios]
    for(const user of user_cloned){
      if(idUser === user.id){
        user.seleccionado = !user.seleccionado
        setUsers(user_cloned)
        return
      }
    }
  }
  function eliminarSeleccionados(){
    const usuariosFiltrados = []
    for(const usuario of usuarios){
        if(!usuario.seleccionado){
            usuariosFiltrados.push(usuario)
        }
    }
    setUsers(usuariosFiltrados)
  }

  
  function eliminarUsuarios(){
    setUsers([])
  }
  let cantidad_seleccionados = 0
  for(const usuario of usuarios){
    if(usuario.seleccionado){
        cantidad_seleccionados = cantidad_seleccionados + 1
    }
  }
  return {
    eliminarUsuarios,
    eliminarSeleccionados,
    eliminarUsuarioPorId,
    toggleSeleccionUsuarioPorId,
    usuarios,
    cantidad_seleccionados
  }
}


export default useUsersList