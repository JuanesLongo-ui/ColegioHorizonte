//import React from 'react'

import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">

      <div className="contenedor-nav">
        
        <div className="menu">
          <NavLink to="/" end className="nav">Inicio</NavLink>
          <NavLink to="/nosotros" className="nav">Nosotros</NavLink>
          <NavLink to="/programas" className="nav">Programas</NavLink>
          <NavLink to="/admisiones" className="nav">Admisiones</NavLink>
          <NavLink to="/contacto" className="nav">Contacto</NavLink>
        </div>

      </div>

    </nav>
  );
};

export default Navbar;