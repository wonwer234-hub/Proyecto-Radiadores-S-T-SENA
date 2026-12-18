import { useState } from 'react';
import { formatoCOP } from '../utils/formato';

function TarjetaProducto({ producto, agregarAlCarrito }) {
  const [cantidad, setCantidad] = useState(1);
  const [agregado, setAgregado] = useState(false);

  const agotado = producto.stock <= 0;
  const pocas = !agotado && producto.stock <= 5;

  const manejarAgregar = () => {
    agregarAlCarrito(producto, Math.min(cantidad, producto.stock));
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

      {agotado && <p className="stock-info agotado">Agotado</p>}
      {pocas && <p className="stock-info bajo">¡Últimas {producto.stock} unidades!</p>}
      {!agotado && !pocas && <p className="stock-info">Disponible</p>}

      <div className="tarjeta-pie">
        {!agotado && (
          <div className="selector-cantidad">
            <button onClick={() => setCantidad(Math.max(1, cantidad - 1))}>−</button>
            <span>{cantidad}</span>
            <button onClick={() => setCantidad(Math.min(producto.stock, cantidad + 1))}>+</button>
          </div>
        )}

        <button
          className={agregado ? 'boton-comprar boton-agregar agregado' : 'boton-comprar boton-agregar'}
          onClick={manejarAgregar}
          disabled={agotado}
        >
          {agotado ? 'Agotado' : agregado ? '✔ Agregado' : 'Agregar al carrito'}
        </button>
      </div>
    </article>
  );
}

export default TarjetaProducto;