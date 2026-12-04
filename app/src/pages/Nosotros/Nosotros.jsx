import "./Nosotros.css";

const Nosotros = () => {
  return (
    <main className="nosotros">
      <section className="nosotros-intro">
        <h1>Sobre Nosotros</h1>
        <div className="tarjeta-historia">
          <div className="historia-texto">
            <h2>Nuestra historia</h2>
            <p>
              Fundado en 1995, el Colegio Horizonte nació con la visión de
              brindar una educación accesible, humana y de alta calidad. A lo
              largo de más de tres décadas hemos formado miles de egresados
              exitosos.
            </p>
          </div>
          <div className="historia-decoracion"></div>
        </div>
      </section>

      <section className="mision-vision">
        <article className="tarjeta-mv">
          <h3>Misión</h3>
          <p>
            Formar ciudadanos íntegros, críticos y creativos, capaces de
            transformar positivamente su entorno mediante el conocimiento y los
            valores éticos.
          </p>
        </article>

        <article className="tarjeta-mv">
          <h3>Visión</h3>
          <p>
            Ser reconocidos para el año 2030 como una institución educativa líder
            en innovación pedagógica y desarrollo humano en la región.
          </p>
        </article>
      </section>
    </main>
  );
};

export default Nosotros;
