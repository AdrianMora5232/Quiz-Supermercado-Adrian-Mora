import React from 'react'
import './StylesPaginaPrincipal.css'
import 'bootstrap/dist/js/bootstrap.bundle.min';




import { useNavigate } from 'react-router-dom';

function ComPaginaPrincipal() {
    const navigate = useNavigate();
    return (
        <div className="position-relative">
            <button 
                className="btn btn-warning position-absolute top-0 end-0 m-3" 
                onClick={() => navigate('/Perfil')}
                style={{ zIndex: 1000 }}
            >
                Ver Perfil
            </button>

            <h1 className='TituloPrincipal'>Supermarket</h1>
            <h2 className='SubTitulo'>Su Tienda virtual de confianza</h2>

            <div class="row">
                <div class="col-4">
                    <nav id="navbar-example3" class="h-100 flex-column align-items-stretch pe-4 border-end">
                        <nav class="nav nav-pills flex-column">
                            <a class="nav-link" href="#item-1">Granos</a>
                            <nav class="nav nav-pills flex-column">
                                <a class="nav-link ms-3 my-1" href="#item-1-1">Salsas</a>
                                <a class="nav-link ms-3 my-1" href="#item-1-2">Verduras</a>
                            </nav>
                            <a class="nav-link" href="#item-2">Productos de limpieza</a>
                            <a class="nav-link" href="#item-3">Snacks</a>
                            <nav class="nav nav-pills flex-column">
                                <a class="nav-link ms-3 my-1" href="#item-3-1">Bebidas</a>
                                <a class="nav-link ms-3 my-1" href="#item-3-2">Congelados</a>
                            </nav>
                        </nav>
                    </nav>
                </div>

                <div class="col-8">
                    <div data-bs-spy="scroll" data-bs-target="#navbar-example3" data-bs-smooth-scroll="true" class="scrollspy-example-2" tabindex="0">
                        <div id="item-1">
                            <h4>Granos</h4>
                            <ul>
                                <li>Arroz</li>
                                <li>Frijol</li>
                                <li>Trigo</li>
                                <li>Maiz</li>
                                <li>Sal</li>
                                <li>Azucar</li>
                                <li>Cafe</li>
                                <li>Harina</li>
                                <li>Pimienta</li>
                            </ul>
                           <img src="https://img.freepik.com/fotos-premium/varios-granos-legumbres-granos-muchos-tipos-cereales-recogidos-juntos-agricultura-concepto-alimentacion-saludable-closeup-enfoque-selectivo_331695-19171.jpg?w=2000" alt="" height={100} width={350} />

                        </div>

                        <div id="item-1-1">
                            <h5>Salsas</h5>
                            <ul>
                                <li>Salsa de tomate</li>
                                <li>Salsa Lizano</li>
                                <li>mostaza</li>
                                <li>Mayonesa</li>
                                <li>Salsa Rosada</li>
                                <li>Salsa para Sandwich</li>
                                <li>Salsa agridulce</li>
                            </ul>
                            <img src="https://media.istockphoto.com/id/1429744405/es/foto/conjunto-de-diferentes-salsas-de-inmersi%C3%B3n.jpg?s=170667a&w=0&k=20&c=m7ULVVXcobWZWygGbrPIM2EirzuuGTFtlH2mo_eWs_g=" alt="" height={100} width={350} />
                        </div>

                        <div id="item-1-2">
                            <h5>Verduras</h5>
                            <ul>
                                <li>Zanahoria</li>
                                <li>Cebolla</li>
                                <li>Tomate</li>
                                <li>Lechuga</li>
                                <li>Culantro</li>
                                <li>Repollo</li>
                                <li>Chile DUlce</li>
                                <li>Limon</li>
                                <li>Papas</li>
                            </ul>
                            <img src="https://tse4.mm.bing.net/th/id/OIP.HhxAoe-qNFb3QPI-CHJPMwHaEg?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" height={100} width={350} />
                        </div>
                        <div id="item-2">
                            <h4>Productos de limpieza</h4>
                            <ul>
                                <li>Bolsas de basura</li>
                                <li>Escobas</li>
                                <li>Jabon para Trastes</li>
                                <li>Antigrasa</li>
                                <li>PaloPisos</li>
                                <li>Palas</li>
                                <li>Esponjas</li>
                            </ul>
                            <img src="https://tse1.mm.bing.net/th/id/OIP.Zrsfs6ebG4_CfCta1Ma_tQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3" alt="" height={100} width={350} />

                        </div>
                        <div id="item-3">
                            <h4>Snacks</h4>
                            <ul>
                                <li>Chocolate</li>
                                <li>Doritos</li>
                                <li>Palomitas</li>
                                <li>Gomitas</li>
                                <li>Dulces</li>
                                <li>Mani</li>
                            </ul>
                            <img src="https://www.shutterstock.com/image-photo/dubai-united-arab-emirates-jun-600nw-1983481046.jpg" alt="" height={100} width={350} />
                        </div>
                        <div id="item-3-">
                            <h5>Bebidas</h5>
                            <ul>
                                <li>Coca Cola</li>
                                <li>Fanta</li>
                                <li>Bic Cola</li>
                                <li>Cana Dri</li>
                                <li>Tropical</li>
                                <li>Jet</li>
                                <li>Pepsi</li>
                            </ul>
                            <img src="https://i.pinimg.com/originals/be/3d/20/be3d2006eb16cccb2e1b07070669a525.png" alt="" height={100} width={350} />
                        </div>
                        <div id="item-3-2">
                            <h5>Congelados</h5>
                            <ul>
                        <li>Tortas pollo</li>
                        <li>Papas Fritas</li>
                        <li>Tacos</li>
                        <li>helados</li>
                        <li>tortas de carne</li>
                        <li>Yuquitas fritas</li>
                            </ul>
                            <img src="https://cdn.pixabay.com/photo/2016/04/18/06/06/frozen-food-1336013_1280.jpg" alt="" height={100} width={350}/>
                        </div>




                    </div>
                </div>
            </div>
<br />
<br />
<br />
<nav>
  <a href="https://www.youtube.com/watch?v=skyk3T7Hu1g&list=RDskyk3T7Hu1g&start_radio=1"><strong>Supermercado Monlaferte</strong> </a>
</nav>


        </div>
    )
}

export default ComPaginaPrincipal
