import { Link } from 'react-router-dom';

function Pie() {
  return (
    <footer className="pie">
      <div className="pie-contenido">
        <div>
          <strong className="pie-logo">RADIADORES <span>S&T</span></strong>
          <p>En radiadores S&T queremos que nuestros clientes disfruten de la mejor atención y soluciones para sus vehículos y sus radiadores.</p>
        </div>

        <div>
          <h4>Mapa de navegación</h4>
          <Link to="/">Inicio</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/nosotros">Nosotros</Link>
          <Link to="/contacto">Contacto</Link>
          <Link to="/login">Acceso administrador</Link>
        </div>

        <div>
          <h4>Contacto</h4>
          <p>📍 Calle 45 # 17-25, Bogotá</p>
          <p>📞 305 2826392</p>
          <p>✉️ Wonwer234@gmail.com</p>
          <p>🕒 Lunes a sábado, 8:00 a.m. a 6:00 p.m.</p>
        </div>
      </div>

      <div className="pie-final">
        © {new Date().getFullYear()} Radiadores S&T. Todos los derechos reservados.
      </div>
    </footer>
  );
}

export default Pie;