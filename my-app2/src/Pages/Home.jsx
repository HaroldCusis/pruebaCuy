import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Home.css'

function Home() {
  const navigate = useNavigate(); // 👈 hook para navegar

  return (
    <div className="body">
      <div className="containerPrimero">
        <div className="containerSegundo">
          
          {/* Imagen del cuy con texto encima */}
          <div className="imagenContainer">
            <img 
              src="https://media.istockphoto.com/id/96659316/es/foto/conejillo-de-indias.jpg?s=612x612&w=0&k=20&c=XKEQekBtnN_E5TAsQOfHvk_wo4rijVWTTNYOMiWcaMk=" 
              alt="LogoCuyNegro"
              className="logoCuyNegro"
            />
          </div>

          {/* Texto al lado derecho */}
          <div className="textoCuy">
            <h1 className="tituloPrincipal">¡BIENVENIDOS!</h1>
            <h2 className="subtitulo">¡Descubre el sabor y la tradición con nosotros!</h2>
            <p className="descripcion">
              Somos la primera empresa en Colombia que te ofrece la mejor calidad en cuyes vivos y preparados. 
              Nuestro portafolio cuenta con productos para diferentes gustos y formas de preparación: 
              cuyes tiernos, recetas típicas, y experiencias auténticas para disfrutar en familia.
              Ya sea que busques llevar uno a casa o disfrutar de nuestras recetas típicas, este 
              es el lugar perfecto para vivir una experiencia auténtica y única."
            </p>
            <div className="botones">
              <button className="btn" onClick={() => navigate("/productos")}>
                Productos
              </button>
              <button className="btn" onClick={() => navigate("/mascotas")}>
                Mascotas
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Home
