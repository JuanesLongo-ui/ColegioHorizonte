import { Link } from "react-router-dom";
import "./Inicio.css";

const Inicio = () => {
  return (
    <main className="inicio">
      {/* Banner principal */}
      <section className="hero-inicio">
        <div className="hero-contenido">
          <h1>Formando el futuro con excelencia</h1>
          <p>
            Educación integral desde preescolar hasta bachillerato con énfasis
            en ciencia, tecnología y valores humanos.
          </p>
          <Link to="/inicio/admisiones" className="btn-acento">
            Inscríbete ahora
          </Link>
        </div>
        <div className="hero-decoracion"></div>
      </section>

      {/* Sección ¿Por qué elegirnos? */}
      <section className="por-que-elegirnos">
        <h2>¿Por qué elegirnos?</h2>
        <div className="grid-beneficios">
          <article className="tarjeta-beneficio">
            <h3>Excelencia Académica</h3>
            <p>
              Docentes altamente calificados y programas actualizados según los
              estándares nacionales e internacionales.
            </p>
          </article>

          <article className="tarjeta-beneficio">
            <h3>Formación en Valores</h3>
            <p>
              Fomentamos el respeto, la responsabilidad y el compromiso social
              en cada etapa del aprendizaje.
            </p>
          </article>

          <article className="tarjeta-beneficio">
            <h3>Tecnología e Innovación</h3>
            <p>
              Laboratorios modernos, aulas digitales y talleres de robótica y
              programación.
            </p>
          </article>
        </div>
      </section>
    </main>
  );
};

export default Inicio;
