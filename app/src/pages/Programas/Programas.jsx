import "./Programas.css";

const Programas = () => {
  return (
    <main className="programas">
      <h1>Programas Académicos</h1>

      <div className="lista-programas">
        <article className="tarjeta-programa primaria">
          <div className="programa-info">
            <h2>Educación Básica Primaria (1° a 5°)</h2>
            <p>
              Desarrollo de habilidades comunicativas, pensamiento lógico y
              exploración artística en un ambiente cálido y seguro.
            </p>
          </div>
          <div className="programa-circulo"></div>
        </article>

        <article className="tarjeta-programa secundaria">
          <div className="programa-info">
            <h2>Educación Básica Secundaria (6° a 9°)</h2>
            <p>
              Fortalecimiento en ciencias naturales, matemáticas, idiomas y
              proyectos de investigación escolar.
            </p>
          </div>
          <div className="programa-circulo"></div>
        </article>

        <article className="tarjeta-programa tecnica">
          <div className="programa-info">
            <h2>Educación Media Técnica (10° y 11°)</h2>
            <p>
              Preparación para la educación superior con énfasis en desarrollo
              de software, gestión empresarial y liderazgo.
            </p>
          </div>
          <div className="programa-circulo"></div>
        </article>
      </div>
    </main>
  );
};

export default Programas;
