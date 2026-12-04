import "./Admisiones.css";

const Admisiones = () => {
  return (
    <main className="admisiones">
      <h1>Proceso de Admisiones</h1>

      <section className="banner-admisiones">
        <div className="admisiones-texto">
          <h2>Admisiones 2027</h2>
          <p>
            Inscripciones abiertas para todos los niveles educativos. Conoce
            los pasos para hacer parte de nuestra familia.
          </p>
        </div>
        <div className="admisiones-circulo"></div>
      </section>

      <section className="pasos-admision">
        <h2>Pasos para inscribirte</h2>
        <ol className="lista-pasos">
          <li>Diligenciar el formulario de solicitud en línea o en secretaría.</li>
          <li>Presentar documentos de identidad y certificados académicos anteriores.</li>
          <li>Asistir a la entrevista familiar y valoración académica.</li>
          <li>Formalizar la matrícula dentro de las fechas establecidas.</li>
        </ol>
      </section>

      <section className="tabla-fechas">
        <h2>Fechas Importantes</h2>
        <table>
          <thead>
            <tr>
              <th>Actividad</th>
              <th>Fecha</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Apertura de inscripciones</td>
              <td>1 de agosto de 2026</td>
            </tr>
            <tr>
              <td>Entrevistas y valoraciones</td>
              <td>15 al 30 de septiembre de 2026</td>
            </tr>
            <tr>
              <td>Publicación de resultados</td>
              <td>10 de octubre de 2026</td>
            </tr>
            <tr>
              <td>Matrículas ordinarias</td>
              <td>1 al 20 de noviembre de 2026</td>
            </tr>
          </tbody>
        </table>
      </section>
    </main>
  );
};

export default Admisiones;
