import { useState } from 'react';

function Contacto() {
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
    e.target.reset();
  };

  return (
    <section className="pagina">
      <h2 className="titulo-pagina">Contacto</h2>
      <h3>¡¡Contáctanos!!</h3>
      <div className="contacto">
        <div className="datos-contacto">
          <p>📍 Dirección: Calle 45 # 17-25, Bogotá</p>
          <p>📞 Teléfono: 305 2826392</p>
          <p>✉️ Correo: Wonwer234@gmail.com</p>
          <p>🕒 Lunes a sábado, 8:00 a.m. a 6:00 p.m.</p>
        </div>
        <form className="formulario" onSubmit={manejarEnvio}>
          <input type="text" placeholder="Tu nombre" required />
          <input type="email" placeholder="Tu correo" required />
          <textarea placeholder="Tu mensaje" rows="4" required />
          <button type="submit" className="boton-comprar">Enviar mensaje</button>
          {enviado && <p className="mensaje-ok">✔ ¡Mensaje enviado!</p>}
        </form>
      </div>
    </section>
  );
}

export default Contacto;