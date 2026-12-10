import "./Nosotros.css";

const Nosotros = () => {
  return (
    <main className="nosotros">
      <section className="encabezado-pagina">
        <h1>Nosotros</h1>
        <p>Conoce nuestra historia, misión, visión y principios institucionales.</p>
      </section>

      <section className="bloques-nosotros">
        <div className="tarjeta-nosotros">
          <h2>Misión</h2>
          <p>
            Formar estudiantes íntegros, críticos y responsables mediante una educación de calidad
            que integra la ciencia, la tecnología y los valores humanos.
          </p>
        </div>

        <div className="tarjeta-nosotros">
          <h2>Visión</h2>
          <p>
            Consolidarnos como una institución educativa referente por su excelencia académica,
            innovación pedagógica y compromiso con la comunidad.
          </p>
        </div>

        <div className="tarjeta-nosotros">
          <h2>Valores</h2>
          <p>
            Respeto, responsabilidad, honestidad, solidaridad y trabajo en equipo en cada etapa
            escolar.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Nosotros;