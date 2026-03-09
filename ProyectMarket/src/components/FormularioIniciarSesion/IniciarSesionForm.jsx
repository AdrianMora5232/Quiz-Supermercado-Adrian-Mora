import React from 'react'
import './IniciarSesion.css'
import { useNavigate } from 'react-router-dom'
import Services from '../../services/Services'
import { useEffect, useState } from 'react'



function IniciarSesionForm() {

  const [nombreUsuario, setNombreUsuario] = useState('')
  const [contraseñaUsuario, setContraseñaUsuario] = useState('')
  const navigate = useNavigate()               

  const [usuarios, setUsuarios] = useState([])

  useEffect(()=>{
    async function traerUsuarios() {
       const data = await Services.getUsuarios()
       setUsuarios(data)
    }
    traerUsuarios()
  },[])

  function validarInicio() {
    const usuarioExiste = usuarios.find((usuario) => 
      usuario.nombreUsuario === nombreUsuario && 
      usuario.contraseñaUsuario === contraseñaUsuario
    )

    if (usuarioExiste) {
      // Save session
      localStorage.setItem('usuarioLogueado', JSON.stringify(usuarioExiste))

      if (usuarioExiste.rol === "Administrador") {
        navigate("/PageAdministrador")
      } else if (usuarioExiste.rol === "Usuario") {
        navigate("/PaginaPrincipalUsuarios")
      } else {
        alert("Rol de usuario no coincide")
      }
    } else {
      alert("El usuario no existe o la contraseña es incorrecta")
    }
  }


  return (
    <div className='Fondo'>
      <h1 className='TituloRegistro'> Iniciar sesion </h1>

      <div className='FormInicio'>
        <h3>Nombre de usuario</h3>
        <input className='className' type="text" value={nombreUsuario} onChange={(e) => setNombreUsuario(e.target.value)} />
        <h3>Contraseña</h3>
        <input className='classPasword' type="password" value={contraseñaUsuario} onChange={(e) => setContraseñaUsuario(e.target.value)} />
        <br />
        <br />
        <button
          onClick={validarInicio}
        className='BotonIniciar'>Iniciar Sesion</button>
        <button className='BotonVolverInicio' onClick={() => { navigate('/') }}       >Volver al inicio</button>

      </div>
    </div>
  )
}

export default IniciarSesionForm
