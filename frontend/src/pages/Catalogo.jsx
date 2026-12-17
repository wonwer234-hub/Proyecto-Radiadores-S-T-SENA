import { useState } from 'react';
import { productos } from '../data/productos';
import TarjetaProducto from '../components/TarjetaProducto';

function Catalogo({ agregarAlCarrito }) {
  const [busqueda, setBusqueda] = useState('');

  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section className="pagina">
      <h2 className="titulo-pagina">Catálogo</h2>
      <p className="texto-pagina">
        Radiadores para carros y motos. Elige la cantidad y agrégalos al carrito.
      </p>

      <input
        className="buscador"
        type="search"
        placeholder="Buscar radiador..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      {filtrados.length === 0 ? (
        <p className="sin-resultados">No encontramos radiadores con ese nombre.</p>
      ) : (
        <div className="rejilla">
          {filtrados.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              agregarAlCarrito={agregarAlCarrito}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default Catalogo;