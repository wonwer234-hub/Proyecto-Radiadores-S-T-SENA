import { Link } from 'react-router-dom';

function Encabezado({ totalUnidades }) {
  return (
    <header className="encabezado">
      <h1>RADIADORES S&T</h1>

      <nav>
        <Link to="/">Inicio</Link>
        <Link to="/catalogo">Catálogo</Link>
        <Link to="/nosotros">NOSOTROS</Link>
        <Link to="/contacto">Contacto</Link>
      </nav>

      <Link to="/carrito" className="boton-carrito">
        🛒 Carrito ({totalUnidades})
      </Link>
    </header>
  );
}

export default Encabezado;