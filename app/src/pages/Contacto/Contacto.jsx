import "./Contacto.css";

const Contacto = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Mensaje enviado correctamente");
  };

  return (
    <main className="contacto">
      <h1>Contáctanos</h1>

      <section className="banner-contacto">
        <div className="contacto-texto">
          <h2>Estamos para ayudarte</h2>
          <p>
            Resuelve tus inquietudes sobre programas, costos educativos o
            visitas guiadas a nuestras instalaciones.
          </p>
        </div>
        <div className="contacto-circulo"></div>
      </section>

      <div className="contacto-grid">
        <form className="formulario-contacto" onSubmit={handleSubmit}>
          <label htmlFor="nombre">Nombre completo</label>
          <input type="text" id="nombre" placeholder="Tu nombre" required />

          <label htmlFor="correo">Correo electrónico</label>
          <input type="email" id="correo" placeholder="correo@ejemplo.com" required />

          <label htmlFor="asunto">Asunto</label>
          <input type="text" id="asunto" placeholder="Motivo de consulta" required />

          <label htmlFor="mensaje">Mensaje</label>
          <textarea id="mensaje" rows="4" placeholder="Escribe tu mensaje aquí..." required></textarea>

          <button type="submit" className="btn-enviar">Enviar</button>
        </form>

        <aside className="info-contacto">
          <h3>Información de Contacto</h3>
          <p><strong>Dirección:</strong> Calle 45 # 12-34, Barrio El Prado</p>
          <p><strong>Teléfono:</strong> (602) 823 4567 - 310 456 7890</p>
          <p><strong>Correo:</strong> info@colegiohorizonte.edu.co</p>
          <p><strong>Horario de atención:</strong> Lunes a viernes, 7:00 a.m. - 4:00 p.m.</p>
        </aside>
      </div>
    </main>
  );
};

export default Contacto;
