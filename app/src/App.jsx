import {Routes,Route,} from "react-router-dom"

import Header from "./components/Header/Header"
import Navbar from "./components/Navbar/Navbar"
import Inicio from "./pages/Inicio/Inicio"
import Contacto from "./pages/Contacto/Contacto"
import Admisiones from "./pages/Admisiones/Admisiones"
import Nosotros from "./pages/Nosotros/Nosotros"
import Programas from "./pages/Programas/Programas"
import Footer from "./components/Footer/Footer"

const App = () => {
  return (
      <>

          <Header/>
          <Navbar/>

          <Routes>
              <Route path="/" element={<Inicio/>}/>
              <Route path="/inicio/contacto" element={<Contacto/>}/>
              <Route path="/inicio/admisiones" element={<Admisiones/>}/>
              <Route path="/inicio/nosotros" element={<Nosotros/>}/>
              <Route path="/inicio/programas" element={<Programas/>}/>
           </Routes>       

          <Footer/> 

  

      </>
  )
}

export default App