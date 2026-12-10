import "./Programas.css";

const Programas = () => {
  return (
    <main className="programas">
      <section className="encabezado-pagina">
        <h1>Programas Académicos</h1>
        <p>Oferta educativa organizada por niveles para acompañar cada etapa escolar.</p>
      </section>

      <section className="lista-programas">

        <div className="tarjeta-programa">
          <h2>Preescolar</h2>
          <p>Estimulación temprana, juego dirigido, expresión artística y primeros hábitos.</p>
        </div>

        <div className="tarjeta-programa">
          <h2>Básica Primaria</h2>
          <p>Comprensión lectora, matemáticas, ciencias naturales, inglés y valores.</p>
        </div>

        <div className="tarjeta-programa">
          <h2>Básica Secundaria y Media</h2>
          <p>Profundización académica, pensamiento crítico, tecnología y orientación vocacional.</p>
        </div>
        
      </section>
    </main>
  );
};

export default Programas;
