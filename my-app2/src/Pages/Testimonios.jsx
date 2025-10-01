import React from 'react'
import './Testimonios.css'

function Testimonios() {
  return (
    <div className="testimoniosContainer">
      <h1 className="tituloTestimonios">Lo que dicen nuestros clientes</h1>

      <div className="testimoniosList">
        {/* Testimonio 1 */}
        <div className="testimonioCard">
          <div className="testimonioHeader">
            <img
              src="https://randomuser.me/api/portraits/women/44.jpg"
              alt="cliente"
              className="avatar"
            />
            <div>
              <h3>Jessica</h3>
              <p className="ubicacion">Pasto, Colombia</p>
              <p className="fecha">Opinión dejada el 8 de Agosto, 2018</p>
            </div>
          </div>
          <div className="estrellas">⭐⭐⭐⭐⭐</div>
          <h4 className="tituloResena">¡El mejor cuy que he probado!</h4>
          <p className="textoResena">
            Probé el cuy asado en familia y fue una experiencia deliciosa. La
            carne estaba suave, bien sazonada y con un sabor auténtico. Sin duda
            volveré a repetir. ¡Muy recomendado!
          </p>
        </div>

        {/* Testimonio 2 */}
        <div className="testimonioCard">
          <div className="testimonioHeader">
            <img
              src="https://randomuser.me/api/portraits/men/32.jpg"
              alt="cliente"
              className="avatar"
            />
            <div>
              <h3>Carlos Ramírez</h3>
              <p className="ubicacion">Bogotá, Colombia</p>
              <p className="fecha">Opinión dejada el 12 de Julio, 2023</p>
            </div>
          </div>
          <div className="estrellas">⭐⭐⭐⭐</div>
          <h4 className="tituloResena">Adopté un cuy y estoy feliz</h4>
          <p className="textoResena">
            Adopté una cobaya skinny y la experiencia fue increíble. Me
            explicaron todos los cuidados y ahora tengo una mascota adorable en
            casa. Muy buena asesoría y atención.
          </p>
        </div>

        {/* Testimonio 3 */}
        <div className="testimonioCard">
          <div className="testimonioHeader">
            <img
              src="https://randomuser.me/api/portraits/women/68.jpg"
              alt="cliente"
              className="avatar"
            />
            <div>
              <h3>María Gómez</h3>
              <p className="ubicacion">Pasto, Colombia</p>
              <p className="fecha">Opinión dejada el 3 de Enero, 2024</p>
            </div>
          </div>
          <div className="estrellas">⭐⭐⭐⭐⭐</div>
          <h4 className="tituloResena">El picante de cuy estuvo delicioso</h4>
          <p className="textoResena">
            Fui con unos amigos y pedimos el picante de cuy. El sabor y la
            atención fueron espectaculares. Se nota la pasión por lo que hacen.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Testimonios