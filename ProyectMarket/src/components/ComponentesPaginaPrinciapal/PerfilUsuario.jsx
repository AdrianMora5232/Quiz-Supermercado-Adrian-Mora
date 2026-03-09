import React from 'react'
import { useNavigate } from 'react-router-dom'
import './PerfilUsuario.css'

function PerfilUsuario() {
  const navigate = useNavigate()
  const usuario = JSON.parse(localStorage.getItem('usuarioLogueado'))

  if (!usuario) {
    return (
      <div className='Fondo'>
        <h1 className='TituloPrincipal'>No hay sesión iniciada</h1>
        <button className='BotonVolver' onClick={() => navigate('/InicioSesion')}>Ir a Iniciar Sesión</button>
      </div>
    )
  }

  return (
    <div className='Fondo'>
      <h1 className='TituloPrincipal'>Perfil de Usuario</h1>
      <div className='PerfilContenedor'>
        <h3 className='DatosPerfil'>Nombre: {usuario.nombreUsuario}</h3>
        <h3 className='DatosPerfil'>Correo: {usuario.correoUsuario}</h3>
        <h3 className='DatosPerfil'>Teléfono: {usuario.telefonoUsuario}</h3>
        <h3 className='DatosPerfil'>Rol: {usuario.rol}</h3>
        
        <br />
        <button className='botonRegistro' onClick={() => {
          localStorage.removeItem('usuarioLogueado')
          navigate('/')
        }}>Cerrar Sesión</button>
        <br />
        <button className='BotonVolver' onClick={() => navigate(-1)}>Volver</button>
      </div>
    </div>
  )
}

export default PerfilUsuario
