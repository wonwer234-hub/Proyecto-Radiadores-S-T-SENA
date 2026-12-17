function Nosotros() {
  return (
    <section className="pagina">
      <h2 className="titulo-pagina">Nosotros</h2>
      <p className="texto-pagina">
        La empresa Radiadores S&T es un emprendimiento dedicado a la venta, reparación y solución de radiadores de carros y motos.
        Sin embargo, actualmente no cuenta con una estructura organizacional definida en su área de inventario impidiendo así llevar
        un seguimiento y control eficiente. repercutiendo así en la insatisfacción de sus clientes y la disminución de la rentabilidad
        de la empresa, obstaculizando así, el crecimiento empresarial y limitando la capacidad de la empresa para competir eficazmente en el mercado.
      </p>

      <div className="rejilla rejilla-info">
        <article className="tarjeta tarjeta-info">
          <div className="tarjeta-imagen">
            <img src="radiadores/Mision.jpg" alt="Misión" />
          </div>
          <h3>Misión</h3>
          <p>
            Brindar soluciones eficientes en la venta, reparación y mantenimiento de radiadores para carros y motos, garantizando calidad,
            confiabilidad y satisfacción al cliente, mediante la implementación de un sistema de información que optimice el control de inventarios,
            mejore los procesos internos y fortalezca la organización empresarial.
          </p>
        </article>

        <article className="tarjeta tarjeta-info">
          <div className="tarjeta-imagen">
            <img src="/radiadores/Vision.jpg" alt="Visión" />
          </div>
          <h3>Visión</h3>
          <p>
            Ser una empresa líder y competitiva en el mercado de radiadores a nivel regional, reconocida por su excelencia en el servicio,
            eficiencia operativa, innovación en sus procesos y compromiso con la mejora continua, logrando expandirse a nuevos mercados y
            contribuir al desarrollo económico local.
          </p>
        </article>

        <article className="tarjeta tarjeta-info">
          <div className="tarjeta-imagen">
            <img src="/radiadores/Objetivo.jpg" alt="Objetivo" />
          </div>
          <h3>Objetivo</h3>
          <p>
            Implementar un sistema de información que permita optimizar la gestión, control y seguimiento del área de inventario en Radiadores S&T,
            mejorando la eficiencia operativa, la rentabilidad y la satisfacción del cliente.
          </p>
        </article>
      </div>
    </section>
  );
}

export default Nosotros;