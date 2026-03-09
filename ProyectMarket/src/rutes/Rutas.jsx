import React from 'react'
import PageInicio from '../pages/PageInicio'
import InicioSesion from '../pages/InicioSesion'
import { BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import PageRegistro from '../pages/PageRegistro'
import PaginaPrincipalUsuarios from '../pages/PaginaPrincipalUsuarios'
import PageAdministrador from '../pages/PageAdministrador'



import PerfilUsuario from '../components/ComponentesPaginaPrinciapal/PerfilUsuario'

function Rutas() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<PageInicio/>}></Route>
          <Route path='/InicioSesion' element={<InicioSesion/>}></Route>
          <Route path='/Registro' element={<PageRegistro/>}></Route>
          <Route path='/PaginaPrincipalUsuarios' element={<PaginaPrincipalUsuarios/>}></Route>
          <Route path='/PageAdministrador' element={<PageAdministrador/>}></Route>
          <Route path='/Perfil' element={<PerfilUsuario/>}></Route>
        </Routes>
      </Router>
    </div>
  )
}

export default Rutas
