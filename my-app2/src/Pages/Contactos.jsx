import React from 'react'
import './Contactos.css'

function Contactos() {
  return (
    <div className="contactosContainer">
      <h1 className="tituloContacto">Contáctanos</h1>

      <div className="infoContacto">
        <h2>📍 Nuestra ubicación</h2>
        <p>Cra. 25 #15-48, Barrio Centro, Pasto - Nariño, Colombia</p>

        <h2>📞 Teléfono</h2>
        <p>+57 317 456 7890</p>

        <h2>📧 Correo electrónico</h2>
        <p>contactanos@cuyfe.com</p>

        <h2>🕒 Horario de atención</h2>
        <p>Lunes a Sábado: 9:00 am - 7:00 pm</p>
        <p>Domingos y festivos: 10:00 am - 4:00 pm</p>
      </div>

      <div className="formularioContacto">
        <h2>Envíanos un mensaje</h2>
        <form>
          <input type="text" placeholder="Tu nombre" required />
          <input type="email" placeholder="Tu correo" required />
          <textarea placeholder="Escribe tu mensaje aquí..." required></textarea>
          <button type="submit">Enviar</button>
        </form>
      </div>
    </div>
  );
}

export default Contactos