import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import { productos as productosIniciales } from './data/productos';
import Encabezado from './components/Encabezado';
import Pie from './components/Pie';
import Inicio from './pages/Inicio';
import Catalogo from './pages/Catalogo';
import Nosotros from './pages/Nosotros';
import Contacto from './pages/Contacto';
import Carrito from './pages/Carrito';
import Login from './pages/Login';
import Admin from './pages/Admin';

// Credenciales de prueba. Cuando exista el backend, el login se valida allá.
const USUARIO_ADMIN = 'admin';
const CLAVE_ADMIN = 'radiadores123';

const leerGuardado = (clave, porDefecto) => {
  try {
    const guardado = localStorage.getItem(clave);
    return guardado ? JSON.parse(guardado) : porDefecto;
  } catch {
    return porDefecto;
  }
};

function App() {
  const [productos, setProductos] = useState(() => leerGuardado('productos', productosIniciales));
  const [carrito, setCarrito] = useState(() => leerGuardado('carrito', []));
  const [esAdmin, setEsAdmin] = useState(() => sessionStorage.getItem('admin') === 'true');

  useEffect(() => {
    localStorage.setItem('productos', JSON.stringify(productos));
  }, [productos]);

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(carrito));
  }, [carrito]);

  /* ---------- SESIÓN ---------- */

  const iniciarSesion = (usuario, clave) => {
    if (usuario === USUARIO_ADMIN && clave === CLAVE_ADMIN) {
      sessionStorage.setItem('admin', 'true');
      setEsAdmin(true);
      return true;
    }
    return false;
  };

  const cerrarSesion = () => {
    sessionStorage.removeItem('admin');
    setEsAdmin(false);
  };

  /* ---------- INVENTARIO ---------- */

  const crearProducto = (datos) => {
    setProductos((actual) => {
      const nuevoId = Math.max(0, ...actual.map((p) => p.id)) + 1;
      return [...actual, { id: nuevoId, ...datos }];
    });
  };

  const editarProducto = (id, datos) => {
    setProductos((actual) => actual.map((p) => (p.id === id ? { ...p, ...datos } : p)));
  };

  const eliminarProducto = (id) => {
    setProductos((actual) => actual.filter((p) => p.id !== id));
  };

  const restablecerProductos = () => setProductos(productosIniciales);

  /* ---------- CARRITO ---------- */

  const stockDe = (id) => productos.find((p) => p.id === id)?.stock ?? 0;

  const agregarAlCarrito = (producto, cantidad) => {
    setCarrito((actual) => {
      const existe = actual.find((item) => item.id === producto.id);
      const yaEnCarrito = existe ? existe.cantidad : 0;
      const permitido = Math.min(cantidad, producto.stock - yaEnCarrito);

      if (permitido <= 0) return actual;

      if (existe) {
        return actual.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + permitido } : item
        );
      }
      return [...actual, { ...producto, cantidad: permitido }];
    });
  };

  const cambiarCantidad = (id, nuevaCantidad) => {
    if (nuevaCantidad < 1 || nuevaCantidad > stockDe(id)) return;
    setCarrito((actual) =>
      actual.map((item) => (item.id === id ? { ...item, cantidad: nuevaCantidad } : item))
    );
  };

  const quitarDelCarrito = (id) => {
    setCarrito((actual) => actual.filter((item) => item.id !== id));
  };

  const vaciarCarrito = () => setCarrito([]);

  const totalUnidades = carrito.reduce((suma, item) => suma + item.cantidad, 0);

  return (
    <div className="tienda">
      <Encabezado totalUnidades={totalUnidades} esAdmin={esAdmin} />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route
          path="/catalogo"
          element={<Catalogo productos={productos} agregarAlCarrito={agregarAlCarrito} />}
        />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route
          path="/carrito"
          element={
            <Carrito
              carrito={carrito}
              cambiarCantidad={cambiarCantidad}
              quitarDelCarrito={quitarDelCarrito}
              vaciarCarrito={vaciarCarrito}
            />
          }
        />
        <Route path="/login" element={<Login iniciarSesion={iniciarSesion} />} />
        <Route
          path="/admin"
          element={
            esAdmin ? (
              <Admin
                productos={productos}
                crearProducto={crearProducto}
                editarProducto={editarProducto}
                eliminarProducto={eliminarProducto}
                restablecerProductos={restablecerProductos}
                cerrarSesion={cerrarSesion}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="*"
          element={
            <section className="pagina">
              <h2 className="titulo-pagina">Página no encontrada</h2>
            </section>
          }
        />
      </Routes>

      <Pie />
    </div>
  );
}

export default App;