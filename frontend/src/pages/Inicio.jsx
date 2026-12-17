import { Link } from 'react-router-dom';

const beneficios = [
  { icono: '🛡️', titulo: 'Garantía', texto: 'Respaldo en cada radiador que vendemos.' },
  { icono: '🔧', titulo: 'Reparación', texto: 'Reparamos radiadores de carros y motos.' },
  { icono: '🚚', titulo: 'Envíos', texto: 'Llevamos tu pedido hasta donde estés.' },
  { icono: '💬', titulo: 'Asesoría', texto: 'Te ayudamos a elegir el radiador correcto.' },
];

function Inicio() {
  return (
    <>
      <section className="hero">
        <div className="hero-interior">
          <div className="hero-contenido">
            <span className="etiqueta">Venta y reparación de radiadores</span>
            <h2>
              Mantén tu motor <span className="resaltado">siempre frío</span>
            </h2>
            <p>
              Radiadores para carros y motos con calidad, buen precio y
              atención cercana.
            </p>
            <div className="hero-botones">
              <Link to="/catalogo" className="boton-comprar">Ver catálogo</Link>
              <Link to="/contacto" className="boton-secundario">Contáctanos</Link>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="radiador-dibujo"></div>
          </div>
        </div>
      </section>

      <section className="seccion">
        <div className="seccion-titulo">
          <h2>¿Por qué elegirnos?</h2>
          <p>Todo lo que necesitas para el sistema de refrigeración de tu vehículo.</p>
        </div>

        <div className="beneficios-rejilla">
          {beneficios.map((b) => (
            <article className="beneficio" key={b.titulo}>
              <div className="beneficio-icono">{b.icono}</div>
              <h3>{b.titulo}</h3>
              <p>{b.texto}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="banner">
        <div className="banner-interior">
          <div>
            <h2>¿No sabes qué radiador necesita tu vehículo?</h2>
            <p>Escríbenos y te ayudamos a encontrarlo.</p>
          </div>
          <Link to="/contacto" className="boton-comprar boton-blanco">
            Hablar con un asesor
          </Link>
        </div>
      </section>
    </>
  );
}

export default Inicio;