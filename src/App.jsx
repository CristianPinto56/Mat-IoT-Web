import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Indicador from './components/Indicador.jsx'
import Problema from './components/Problema.jsx'
import Componentes from './components/Componentes.jsx'
import Planes from './components/Planes.jsx'
import Soporte from './components/Soporte.jsx'
import VistaFisica from './components/VistaFisica.jsx'
import Contacto from './components/Contacto.jsx'
import Footer from './components/Footer.jsx'
import BotonTema from './components/BotonTema.jsx'

// La página completa es la suma de sus piezas, en el mismo orden en que se ven
export default function App() {
  return (
    <>
      <header className="bloque-azul" id="inicio">
        <Navbar />
        <Hero />
      </header>

      <main>
        <Indicador />
        <Problema />
        <Componentes />
        <Planes />
        <Soporte />
        <VistaFisica />
        <Contacto />
      </main>

      <Footer />
      <BotonTema />
    </>
  )
}
