import React, { useState } from 'react'
import Services from '../../services/ServicesProductos'
import './Datos.css'


function MostrarProducto({ productos, setProductos }) {

  const [nombre, setNombre] = useState("")
  const [cantidad, setCantidad] = useState("")
  const [precio, setPrecio] = useState("")

  const [editandoId, setEditandoId] = useState(null)

  async function editar(id) {

    const objProducto = {
      nombreProducto: nombre,
      cantidadProducto: cantidad,
      precioProducto: precio
    }

    const valorEditado = await Services.putProductos(objProducto, id)

//Con esto puedo editar el valor
    setProductos(productos.map(p => p.id === id ? valorEditado : p))
    setEditandoId(null)

  }

  async function eliminar(id) {
    const confirmacion = window.confirm("¿Estás seguro de que deseas eliminar este producto?")
    if (confirmacion) {
      await Services.deleteProductos(id)
      setProductos(productos.filter(p => p.id !== id))
    }
  }

  function nombreProducto(evento) {
    setNombre(evento.target.value)
  }

  function cantidadProducto(evento) {
    setCantidad(evento.target.value)
  }

  function precioProducto(evento) {
    setPrecio(evento.target.value)
  }

  function activarEdicion(producto) {
    setEditandoId(producto.id)
    setNombre(producto.nombreProducto)
    setCantidad(producto.cantidadProducto)
    setPrecio(producto.precioProducto)
  }

  return (
    <div>
      {productos.map((producto) => (
        <div key={producto.id} className='producto-card'>
          <p className='NombreProducto'>{producto.nombreProducto}</p>
          <p className='CantidadProducto'>{producto.cantidadProducto}</p>
          <p className='PrecioProducto'>{producto.precioProducto}</p>

          {editandoId === producto.id ? (
            <>
              <input type="text" value={nombre} onChange={nombreProducto} />
              <input type="text" value={cantidad} onChange={cantidadProducto} />
              <input type="text" value={precio} onChange={precioProducto} />
              <button onClick={() => editar(producto.id)}>Guardar</button>
              <button onClick={() => setEditandoId(null)}>Cancelar</button>
            </>
          ) : (
            <button onClick={() => activarEdicion(producto)}>Editar</button>
          )}

          <button onClick={() => eliminar(producto.id)}>Eliminar</button>
        </div>
      ))}
    </div>
  )
}

export default MostrarProducto
