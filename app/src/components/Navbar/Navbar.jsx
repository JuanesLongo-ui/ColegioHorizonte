import { NavLink } from "react-router-dom"
import "./Navbar.css"
import logo from "../../assets/img/logo.png"

const Navbar = () => {
  return (
    <nav>

        <div className="contenedor-nav">
            <div className="logo">
                <img src={logo} alt="Logo Colegio Horizonte" />
            </div >

            <div className="menu">
                <NavLink to="/inicio" end className="nav">Inicio</NavLink>
                <NavLink to="/inicio/admisiones" className="nav">Admisiones</NavLink>
                <NavLink to="/inicio/contacto" className="nav">Contacto</NavLink>
                <NavLink to="/inicio/nosotros" className="nav">Nosotros</NavLink>
                <NavLink to="/inicio/programas" className="nav">Programas</NavLink>
            </div>
                
        </div>
             
    </nav>
  )
}

export default Navbar