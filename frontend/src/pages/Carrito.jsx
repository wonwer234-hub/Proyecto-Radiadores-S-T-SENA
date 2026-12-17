import { Link } from 'react-router-dom';
import { formatoCOP } from '../utils/formato';

function Carrito({ carrito, cambiarCantidad, quitarDelCarrito, vaciarCarrito }) {
  const total = carrito.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  if (carrito.length === 0) {
    return (
      <section className="pagina">
        <h2 className="titulo-pagina">Tu carrito</h2>
        <p className="texto-pagina">Tu carrito está vacío.</p>
        <div className="centrado">
          <Link to="/catalogo" className="boton-comprar">Ir al catálogo</Link>
        </div>
      </section>
    );
  }

  return (
    <section className="pagina">
      <h2 className="titulo-pagina">Tu carrito</h2>

      <div className="lista-carrito">
        {carrito.map((item) => (
          <div className="item-carrito" key={item.id}>
            <div className="item-producto">
              <img src={item.imagen} alt={item.nombre} />
              <strong>{item.nombre}</strong>
            </div>

            <span className="item-precio">{formatoCOP(item.precio)} c/u</span>

            <div className="selector-cantidad">
              <button onClick={() => cambiarCantidad(item.id, item.cantidad - 1)}>−</button>
              <span>{item.cantidad}</span>
              <button onClick={() => cambiarCantidad(item.id, item.cantidad + 1)}>+</button>
            </div>

            <strong className="item-subtotal">
              {formatoCOP(item.precio * item.cantidad)}
            </strong>

            <button className="boton-quitar" onClick={() => quitarDelCarrito(item.id)}>
              🗑
            </button>
          </div>
        ))}
      </div>

      <div className="resumen">
        <h3>Total: {formatoCOP(total)}</h3>
        <div className="acciones">
          <button className="boton-vaciar" onClick={vaciarCarrito}>Vaciar carrito</button>
          <button className="boton-comprar" onClick={() => alert('¡Gracias por tu compra!')}>
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  );
}

export default Carrito;