import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function Encabezado({ totalUnidades, esAdmin }) {
  const [abierto, setAbierto] = useState(false);
  const cerrar = () => setAbierto(false);

  return (
    <header className="encabezado">
      <div className="encabezado-contenido">
        <Link to="/" className="logo" onClick={cerrar}>
          <span className="logo-marca">S&T</span>
          <span className="logo-texto">Radiadores</span>
        </Link>

        <nav className={abierto ? 'menu abierto' : 'menu'}>
          <NavLink to="/" end onClick={cerrar}>Inicio</NavLink>
          <NavLink to="/catalogo" onClick={cerrar}>Catálogo</NavLink>
          <NavLink to="/nosotros" onClick={cerrar}>Nosotros</NavLink>
          <NavLink to="/contacto" onClick={cerrar}>Contacto</NavLink>
          {esAdmin && <NavLink to="/admin" onClick={cerrar}>Admin</NavLink>}
        </nav>

        <div className="encabezado-acciones">
          <Link to="/carrito" className="boton-carrito" onClick={cerrar}>
            🛒 <span className="carrito-texto">Carrito</span>
            <span className="contador">{totalUnidades}</span>
          </Link>

          <button
            className="boton-menu"
            onClick={() => setAbierto(!abierto)}
            aria-label="Abrir menú"
          >
            {abierto ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Encabezado;