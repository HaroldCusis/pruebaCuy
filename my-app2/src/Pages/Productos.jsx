import React from "react";
import "./Productos.css";

function Productos() {
  return (
    <div className="productosContainer">
      <h1 className="productosTitulo">Nuestros Platos de Cuy</h1>
      <p className="productosSubtitulo">
        Descubre los sabores auténticos preparados con tradición y calidad.
      </p>

      <div className="productosGrid">
        {/* Cuy Asado */}
        <div className="productoCard">
          <img 
            src="https://media-cdn.tripadvisor.com/media/photo-m/1280/2a/32/c8/1e/cuy-asado-una-comida.jpg" 
            alt="Cuy Asado" 
          />
          <h3>Cuy Asado</h3>
          <p>Delicioso cuy asado al carbón con una deliciosa ensalada y diferentes acompañantes, receta tradicional andina.</p>
          <span className="precio">$45.000</span>
          <button className="ordenarBtn">Ordenar Ahora 🍴</button>
        </div>

        {/* Cuy Frito */}
        <div className="productoCard">
          <img 
            src="https://bodegaspirit.com/wp-content/uploads/2024/08/Cuy-Frito-en-Tacna.jpg" 
            alt="Cuy Frito" 
          />
          <h3>Cuy Frito</h3>
          <p>Crocante por fuera, jugoso por dentro. Acompañado de mote, maíz y salsa criolla.</p>
          <span className="precio">$42.000</span>
          <button className="ordenarBtn">Ordenar Ahora 🍴</button>
        </div>

        {/* Cuy al Horno */}
        <div className="productoCard">
          <img 
            src="https://machupicchuviajesperu.com/wp-content/uploads/2024/04/cuy-al-horno.jpg" 
            alt="Cuy al Horno" 
          />
          <h3>Cuy al Horno</h3>
          <p>Horneado lentamente con hierbas aromáticas, acompañado de ensalada fresca.</p>
          <span className="precio">$50.000</span>
          <button className="ordenarBtn">Ordenar Ahora 🍴</button>
        </div>

        {/* Cuy Chactado */}
        <div className="productoCard">
          <img 
            src="https://jameaperu.com/assets/images/cuy-chactado_800x534.webp" 
            alt="Cuy Chactado" 
          />
          <h3>Cuy Chactado</h3>
          <p>Tradicional plato peruano, el cuy es frito bajo una piedra para obtener su sabor auténtico.</p>
          <span className="precio">$48.000</span>
          <button className="ordenarBtn">Ordenar Ahora 🍴</button>
        </div>

        {/* Picante de Cuy */}
        <div className="productoCard">
          <img 
            src="https://comedera.com/wp-content/uploads/sites/9/2025/02/picante-de-cuy-peru-1.jpg?fit=1316,877&crop=0px,69px,1316px,740px" 
            alt="Picante de Cuy" 
          />
          <h3>Picante de Cuy</h3>
          <p>Cuy crujiente acompañado con una salsa espesa y picante a base de 
            ají amarillo, maní y especias. Su sabor intenso y su textura crocante 
            lo convierten en un manjar típico de la gastronomía andina.</p>
          <span className="precio">$60.000</span>
          <button className="ordenarBtn">Ordenar Ahora 🍴</button>
        </div>
      </div>
    </div>
  );
}

export default Productos;
