import { useState } from 'react';
import { formatoCOP } from '../utils/formato';

function TarjetaProducto({ producto, agregarAlCarrito }) {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  const manejarAgregar = () => {
    agregarAlCarrito(producto, cantidad);
    setCantidad(1);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 1500);
  };

  return (
    <article className="tarjeta">
      <div className="tarjeta-imagen">
        <img src={producto.imagen} alt={producto.nombre} />
      </div>

      <h3>{producto.nombre}</h3>
      <p className="precio">{formatoCOP(producto.precio)}</p>

      <div className="tarjeta-pie">
        <div className="selector-cantidad">
          <button onClick={() => setCantidad(Math.max(1, cantidad - 1))}>−</button>
          <span>{cantidad}</span>
          <button onClick={() => setCantidad(cantidad + 1)}>+</button>
        </div>

        <button
          className={agregado ? 'boton-comprar boton-agregar agregado' : 'boton-comprar boton-agregar'}
          onClick={manejarAgregar}
        >
          {agregado ? '✔ Agregado' : 'Agregar al carrito'}
        </button>
      </div>
    </article>
  );
}

export default TarjetaProducto;