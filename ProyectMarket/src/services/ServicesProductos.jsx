async function getProductos() {

    try {

        const respuestaServidor = await fetch("http://localhost:3001/Productos")
      
        
        const datosProductos= await respuestaServidor.json();
   
        
        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al obtener los productos", error);
    }


}





//POST productos AQUI S EVA A CREAR LA FUNCION PARA GUARDAR UN NUEVO USUARIO


async function postProductos(Productos){

       try {

        const respuesta = await fetch("http://localhost:3001/Productos",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(Productos)

        })

        const datosProductos= await respuesta.json();

        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al obtener los producto", error);
    }



}




//PUT


async function putProductos(Productos,id){

       try {

        const respuesta = await fetch("http://localhost:3001/Productos/"+id,{
            method:"PUT",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(Productos)

        })

        const datosProductos= await respuesta.json();

        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al actualizar los cambios", error);
    }
}



//DELETE



async function deleteProductos(id){

       try {

        const respuesta = await fetch("http://localhost:3001/Productos/"+id,{
            method:"DELETE",
        })

        const datosProductos= await respuesta.json();

        return datosProductos;
        
    } catch (error) {
        
        console.error("Error al Eliminar el producto", error);
    }
}




export default {postProductos,getProductos,putProductos,deleteProductos}