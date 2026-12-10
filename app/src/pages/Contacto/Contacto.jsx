import { useState } from "react";
import "./Contacto.css";

const Contacto = () => {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    setEnviado(true);
    setNombre("");
    setCorreo("");
    setMensaje("");
  };

  return (
    <main className="contacto">
      <section className="encabezado-pagina">
        <h1>Contacto</h1>
        <p>Escríbenos para resolver tus inquietudes sobre la institución o el proceso escolar.</p>
      </section>

      <section className="contenedor-contacto">
        <div className="info-contacto">
          <h2>Canales de atención</h2>
          <p><strong>Dirección:</strong> Calle 5 # 10-20, Popayán, Cauca</p>
          <p><strong>Teléfono:</strong> (602) 820 0000</p>
          <p><strong>Correo:</strong> info@colegiohorizonte.edu.co</p>
          <p><strong>Horario:</strong> Lunes a viernes, 7:00 a.m. a 4:00 p.m.</p>
        </div>

        <form className="formulario-contacto" onSubmit={manejarEnvio}>
          <h2>Enviar mensaje</h2>

          <label htmlFor="nombre">Nombre completo</label>
          <input
            id="nombre"
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />

          <label htmlFor="correo">Correo electrónico</label>
          <input
            id="correo"
            type="email"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <label htmlFor="mensaje">Mensaje</label>
          <textarea
            id="mensaje"
            rows="4"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            required
          />

          <button type="submit" className="btn-enviar">Enviar mensaje</button>

          {enviado && <p className="mensaje-enviado">Mensaje enviado correctamente.</p>}
        </form>
      </section>
    </main>
  );
};

export default Contacto;