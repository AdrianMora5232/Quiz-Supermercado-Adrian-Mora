import React from 'react'
import './Datos.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Services from '../../services/ServicesProductos'

function DatosAdmin({ onProductoAgregado }) {


  const [nombreProducto, setNombreProducto] = useState('')
  const [precioProducto, setPrecioProducto] = useState('')
  const [cantidadProducto, setCantidadProducto] = useState('')
  const navigate = useNavigate()

  async function AgregarProducto() {
    if (nombreProducto === "" || precioProducto === "" || cantidadProducto === "") {
      alert("Los campos tienen que estar llenos")
      return;
    }

    const ObjProducto = {
      nombreProducto: nombreProducto,
      precioProducto: precioProducto,
      cantidadProducto: cantidadProducto
    }

    try {
      const productoAlmacenado = await Services.postProductos(ObjProducto)
      console.log(productoAlmacenado)

      alert("Producto agregado exitosamente")


      setNombreProducto("")
      setPrecioProducto("")
      setCantidadProducto("")

      if (onProductoAgregado) {
        onProductoAgregado()
      }

    } catch (error) {
      console.error("Error al agregar el producto:", error)
      alert("Hubo un error al agregar el producto")
    }
  }

  function CerrarSesion() {
    navigate('/')
  }

  return (
    <div>
      <div className='HeaderAdmin'>
        <h1 className='TituloPrincipalAdmin'>Pagina de administrador</h1>
        <button onClick={CerrarSesion} className='BotonCerrarSesion'>Cerrar Sesión</button>
      </div>

      <div className='ContenedorDatosAdmin'>
        <h4>Nombre del Producto</h4>
        <input className='NombreProducto' type="text" value={nombreProducto} onChange={(e) => setNombreProducto(e.target.value)} />
        <h4>Precio</h4>
        <input className='PrecioProducto' type="text" value={precioProducto} onChange={(e) => setPrecioProducto(e.target.value)} />
        <h4>Cantidad</h4>
        <input className='CantidadProducto' type="text" value={cantidadProducto} onChange={(e) => setCantidadProducto(e.target.value)} />
        <br />
        <br />
        <button onClick={AgregarProducto} className='BotonAgregarProducto'>Agregar Producto</button>



      </div>



    </div>
  )
}

export default DatosAdmin
