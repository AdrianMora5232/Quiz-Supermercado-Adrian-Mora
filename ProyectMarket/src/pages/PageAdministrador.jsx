import React, { useState, useEffect } from 'react'
import DatosAdmin from '../components/ComponentesPaginaAdmin/DatosAdmin'
import MostrarProducto from '../components/ComponentesPaginaAdmin/MostrarProducto'
import Services from '../services/ServicesProductos'

function PageAdministrador() {
  const [productos, setProductos] = useState([])

  const cargarProductos = async () => {
    const dataProductos = await Services.getProductos()
    setProductos(dataProductos)
  }

  useEffect(() => {
    cargarProductos()
  }, [])

  return (
    <div>
      <DatosAdmin onProductoAgregado={cargarProductos} />
      <MostrarProducto productos={productos} setProductos={setProductos} />
    </div>
  )
}

export default PageAdministrador
