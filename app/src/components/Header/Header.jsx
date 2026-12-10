//import React from 'react'

import { Link } from "react-router-dom";
import "./Header.css";
import logo from "../../assets/img/logo.png";

const Header = () => {
  return (
    <header className="Header">
      
      <div className="header-contenido">

        <div className="header-marca">
          <Link to="/" className="header-logo">
            <img src={logo} alt="Logo institucional del Colegio Horizonte" />
          </Link>
          <div className="header-textos">
            <h1>Colegio Horizonte</h1>
            <p>Educamos para transformar el futuro</p>
          </div>
        </div>
        
      </div>

    </header>
  );
};

export default Header;