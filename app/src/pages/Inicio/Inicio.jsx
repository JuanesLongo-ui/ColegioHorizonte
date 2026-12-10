import { Link } from "react-router-dom";
import "./Inicio.css";

const beneficios = [
  {
    id: 1,
    titulo: "Docentes calificados",
    descripcion: "Profesores con formación de posgrado y actualización constante."
  },
  {
    id: 2,
    titulo: "Laboratorios modernos",
    descripcion: "Salas de sistemas, robótica y ciencias naturales."
  },
  {
    id: 3,
    titulo: "Formación integral",
    descripcion: "Arte, deporte y convivencia como parte del día a día."
  }
];

const Inicio = () => {
  return (
    <main className="inicio">
      <section className="hero">
        <h1>Bienvenidos al Colegio Horizonte</h1>
        <p>Más de 25 años formando niños y jóvenes con valores, ciencia y tecnología.</p>
        <Link to="/admisiones" className="btn-inscribete">Inscríbete ahora</Link>
      </section>

      <section className="beneficios">
        <h2>¿Por qué elegirnos?</h2>
        <div className="tarjetas">
          {beneficios.map((item) => (
            <div key={item.id} className="tarjeta">
              <h3>{item.titulo}</h3>
              <p>{item.descripcion}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default Inicio;
