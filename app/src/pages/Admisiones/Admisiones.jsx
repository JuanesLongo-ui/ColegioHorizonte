import { Link } from "react-router-dom";
import "./Admisiones.css";

const Admisiones = () => {
  return (
    <main className="admisiones">
      <section className="encabezado-pagina">
        <h1>Admisiones</h1>
        <p>Proceso sencillo y transparente para nuevos estudiantes del Colegio Horizonte.</p>
      </section>

      <section className="pasos-admision">
        <div className="paso">
          <h2>1. Solicitud e información</h2>
          <p>Revisa los requisitos del grado y comunícate con secretaría o coordinación.</p>
        </div>

        <div className="paso">
          <h2>2. Entrega de documentos</h2>
          <p>Presenta registro civil o documento de identidad, certificados anteriores y fotos.</p>
        </div>

        <div className="paso">
          <h2>3. Entrevista y matrícula</h2>
          <p>Participa en la entrevista familiar y completa el proceso de matrícula.</p>
        </div>
      </section>

      <section className="accion-admision">
        <p>¿Tienes dudas sobre cupos o fechas?</p>
        <Link to="/contacto" className="btn-contacto">Ir a Contacto</Link>
      </section>
    </main>
  );
};

export default Admisiones;