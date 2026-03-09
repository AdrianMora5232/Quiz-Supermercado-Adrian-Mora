
import './FormStyles.css'
import Services from '../../services/Services'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function FormRegistro() {

  const [nombreUsuario, setNombreUsuario] = useState('')
  const [correoUsuario, setCorreoUsuario] = useState('')
  const [contraseñaUsuario, setContraseñaUsuario] = useState('')
  const [telefonoUsuario, setTelefonoUsuario] = useState('')
  const [rol, setRol] = useState('Usuario')
  const navigate = useNavigate()

  async function RegistroForm() {

    if (nombreUsuario === "" || correoUsuario === "" || contraseñaUsuario === "" || telefonoUsuario === "" || rol === "") {
      alert("Los campos tienen que estar llenos")
      return;
    }

    const ObjPersona = {
      nombreUsuario: nombreUsuario,
      correoUsuario: correoUsuario,
      contraseñaUsuario: contraseñaUsuario,
      telefonoUsuario: telefonoUsuario,
      rol: rol
    }

    try {
      const usuarioAlmacenado = await Services.postUsuarios(ObjPersona)
      console.log(usuarioAlmacenado)
      
      alert("Registro exitoso")
      
     
      setNombreUsuario("")
      setCorreoUsuario("")
      setContraseñaUsuario("")
      setTelefonoUsuario("")
      
      navigate('/Registro')

    } catch (error) {
      console.error("Error en el registro:", error)
      alert("Hubo un error al registrar el usuario")
    }
  }

  return (
    <div>
      <h1 className='TituloForm'>Inicio de Sesion SuperMarket</h1>

      <div className='Formulario'>
        <h3>Nombre de usuario</h3>
        <input type="text" className='nombreFormStyles' value={nombreUsuario} onChange={(e) => setNombreUsuario(e.target.value)} />
        
        <h3>Correo Electronico</h3>
        <input type="text" className='CorreoFormStyles' value={correoUsuario} onChange={(e) => setCorreoUsuario(e.target.value)} />
        
        <h3>Contraseña</h3>
        <input type="password" className='ContraFormStyles' value={contraseñaUsuario} onChange={(e) => setContraseñaUsuario(e.target.value)} />
        
        <h3>Telefono</h3>
        <input type="text" className='TelefonoFormStyles' value={telefonoUsuario} onChange={(e) => setTelefonoUsuario(e.target.value)} />
        
        <h3>Tipo de usuario</h3>
        <select onChange={(e) => setRol(e.target.value)} value={rol} name="Tipo de usuario" className='UsuarioStyles'>
          <option value="Usuario">Usuario</option>
          <option value="Administrador">Administrador</option>
        </select>
        
        <br />
        <br />
        <button onClick={RegistroForm} className='botonRegistro'>Registrarse</button>
        <br />

        <button onClick={() => { navigate('/Registro') }} className='botonSesion'>Iniciar Sesion</button>
      </div>
       
      <button onClick={() => { navigate('/') }} className='BotonVolver'>Volver al menu</button>
    </div>
  )
}

export default FormRegistro
