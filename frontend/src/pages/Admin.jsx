import { useState } from 'react';
import { formatoCOP } from '../utils/formato';
import FormularioProducto from '../components/FormularioProducto';

const STOCK_BAJO = 5;

function Admin({
  productos,
  crearProducto,
  editarProducto,
  eliminarProducto,
  restablecerProductos,
  cerrarSesion,
}) {
  const [editando, setEditando] = useState(null); // null | 'nuevo' | un producto
  const [busqueda, setBusqueda] = useState('');

  const filtrados = productos.filter((p) =>
    p.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const totalUnidades = productos.reduce((suma, p) => suma + p.stock, 0);
  const valorInventario = productos.reduce((suma, p) => suma + p.stock * p.precio, 0);
  const agotados = productos.filter((p) => p.stock === 0);
  const bajos = productos.filter((p) => p.stock > 0 && p.stock <= STOCK_BAJO);

  const guardar = (datos) => {
    if (editando === 'nuevo') {
      crearProducto(datos);
    } else {
      editarProducto(editando.id, datos);
    }
    setEditando(null);
  };

  const confirmarEliminar = (producto) => {
    if (window.confirm(`¿Eliminar "${producto.nombre}"?`)) {
      eliminarProducto(producto.id);
    }
  };

  const confirmarRestablecer = () => {
    if (window.confirm('Se borrarán los cambios y volverán los datos de ejemplo. ¿Continuar?')) {
      restablecerProductos();
    }
  };

  const insignia = (stock) => {
    if (stock === 0) return <span className="insignia agotado">Agotado</span>;
    if (stock <= STOCK_BAJO) return <span className="insignia bajo">{stock} · Bajo</span>;
    return <span className="insignia ok">{stock}</span>;
  };

  return (
    <section className="pagina">
      <div className="admin-cabecera">
        <div>
          <h2 className="titulo-pagina">Panel de administración</h2>
          <p className="texto-pagina">
            Gestiona el inventario de radiadores: crea, edita y elimina productos
            y controla el stock.
          </p>
        </div>

        <div className="acciones">
          <button className="boton-comprar" onClick={() => setEditando('nuevo')}>
            + Nuevo producto
          </button>
          <button className="boton-claro" onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </div>

      <div className="estadisticas">
        <div className="estadistica">
          <span>Productos</span>
          <strong>{productos.length}</strong>
        </div>
        <div className="estadistica">
          <span>Unidades en stock</span>
          <strong>{totalUnidades}</strong>
        </div>
        <div className="estadistica">
          <span>Valor del inventario</span>
          <strong>{formatoCOP(valorInventario)}</strong>
        </div>
        <div className="estadistica">
          <span>Con alerta de stock</span>
          <strong>{agotados.length + bajos.length}</strong>
        </div>
      </div>

      {(agotados.length > 0 || bajos.length > 0) && (
        <div className="alerta">
          {agotados.length > 0 && (
            <p>
              ⚠️ <strong>Agotados:</strong> {agotados.map((p) => p.nombre).join(', ')}.
            </p>
          )}
          {bajos.length > 0 && (
            <p>
              🔔 <strong>Stock bajo ({STOCK_BAJO} o menos):</strong>{' '}
              {bajos.map((p) => `${p.nombre} (${p.stock})`).join(', ')}.
            </p>
          )}
        </div>
      )}

      {editando && (
        <FormularioProducto
          key={editando === 'nuevo' ? 'nuevo' : editando.id}
          inicial={editando === 'nuevo' ? null : editando}
          onGuardar={guardar}
          onCancelar={() => setEditando(null)}
        />
      )}

      <input
        className="buscador"
        type="search"
        placeholder="Buscar en el inventario..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />

      <div className="tabla-contenedor">
        <table className="tabla">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Tipo</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filtrados.map((p) => (
              <tr key={p.id}>
                <td>
                  <div className="tabla-producto">
                    <img src={p.imagen} alt={p.nombre} />
                    {p.nombre}
                  </div>
                </td>
                <td>{p.tipo}</td>
                <td>{formatoCOP(p.precio)}</td>
                <td>{insignia(p.stock)}</td>
                <td>
                  <div className="acciones-tabla">
                    <button className="boton-mini" onClick={() => setEditando(p)}>Editar</button>
                    <button className="boton-mini peligro" onClick={() => confirmarEliminar(p)}>
                      Eliminar
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filtrados.length === 0 && (
          <p className="tabla-vacia">No hay productos que coincidan.</p>
        )}
      </div>

      <div className="acciones" style={{ marginTop: '24px' }}>
        <button className="boton-claro" onClick={confirmarRestablecer}>
          Restablecer datos de ejemplo
        </button>
      </div>
    </section>
  );
}

export default Admin;