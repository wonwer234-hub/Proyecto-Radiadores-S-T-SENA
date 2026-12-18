import { useState } from 'react';

const vacio = { nombre: '', precio: '', stock: '', tipo: 'Carro', imagen: '' };

function FormularioProducto({ inicial, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(inicial ? { ...inicial } : vacio);
  const [error, setError] = useState('');

  const cambiar = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const enviar = (e) => {
    e.preventDefault();

    const precio = Number(datos.precio);
    const stock = Number(datos.stock);

    if (!String(datos.nombre).trim()) return setError('El nombre es obligatorio.');
    if (!Number.isFinite(precio) || precio <= 0) return setError('El precio debe ser mayor que 0.');
    if (!Number.isInteger(stock) || stock < 0) return setError('El stock debe ser un número entero de 0 o más.');

    onGuardar({
      nombre: String(datos.nombre).trim(),
      precio,
      stock,
      tipo: datos.tipo,
      imagen: String(datos.imagen).trim(),
    });
  };

  return (
    <form className="formulario-producto" onSubmit={enviar}>
      <h3>{inicial ? 'Editar producto' : 'Nuevo producto'}</h3>

      <div className="campos">
        <label className="campo">
          Nombre
          <input name="nombre" value={datos.nombre} onChange={cambiar} placeholder="Radiador Chevrolet Spark" />
        </label>

        <label className="campo">
          Precio (COP)
          <input name="precio" type="number" min="0" value={datos.precio} onChange={cambiar} placeholder="380000" />
        </label>

        <label className="campo">
          Stock (unidades)
          <input name="stock" type="number" min="0" step="1" value={datos.stock} onChange={cambiar} placeholder="10" />
        </label>

        <label className="campo">
          Tipo
          <select name="tipo" value={datos.tipo} onChange={cambiar}>
            <option value="Carro">Carro</option>
            <option value="Moto">Moto</option>
          </select>
        </label>

        <label className="campo">
          Ruta de la imagen
          <input name="imagen" value={datos.imagen} onChange={cambiar} placeholder="/radiadores/spark.jpg" />
        </label>
      </div>

      {error && <p className="error-form">{error}</p>}

      <div className="acciones">
        <button type="submit" className="boton-comprar">Guardar</button>
        <button type="button" className="boton-claro" onClick={onCancelar}>Cancelar</button>
      </div>
    </form>
  );
}

export default FormularioProducto;