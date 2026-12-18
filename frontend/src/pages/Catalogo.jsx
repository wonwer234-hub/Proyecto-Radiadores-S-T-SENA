import { useState } from 'react';
import TarjetaProducto from '../components/TarjetaProducto';

const tipos = ['Todos', 'Carro', 'Moto'];

function Catalogo({ productos, agregarAlCarrito }) {
  const [busqueda, setBusqueda] = useState('');
  const [tipo, setTipo] = useState('Todos');

  const filtrados = productos.filter(
    (p) =>
      p.nombre.toLowerCase().includes(busqueda.toLowerCase()) &&
      (tipo === 'Todos' || p.tipo === tipo)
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

      <div className="filtros">
        {tipos.map((t) => (
          <button
            key={t}
            className={tipo === t ? 'chip activo' : 'chip'}
            onClick={() => setTipo(t)}
          >
            {t === 'Todos' ? 'Todos' : `${t}s`}
          </button>
        ))}
      </div>

      {filtrados.length === 0 ? (
        <p className="sin-resultados">No encontramos radiadores con ese criterio.</p>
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