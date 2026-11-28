import { useState } from 'react'

export default function Navbar() {
  //"abierto" dice si el menú del celular está desplegado (true) o cerrado (false)
  const [abierto, setAbierto] = useState(false)

  return (
    <nav className="navbar navbar-expand-lg navbar-matiot" data-bs-theme="dark">
      <div className="container">
        <a className="navbar-brand d-flex align-items-center gap-2 fw-bold" href="#inicio">
          <span className="logo-circulo">
            <img src="/logo-gato.png" alt="" width="46" height="46" />
          </span>
          Mat IoT
        </a>

        {/* Botón de las 3 rayitas (solo se ve en celular) */}
        <button
          className="navbar-toggler"
          type="button"
          aria-label="Abrir o cerrar el menú"
          onClick={() => setAbierto(!abierto)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Si "abierto" es true se agrega la clase "show" y el menú aparece */}
        <div className={abierto ? 'collapse navbar-collapse show' : 'collapse navbar-collapse'}>
          {/* Al hacer clic en cualquier link, el menú se cierra */}
          <ul className="navbar-nav ms-auto gap-lg-3" onClick={() => setAbierto(false)}>
            <li className="nav-item"><a className="nav-link" href="#inicio">Inicio</a></li>
            <li className="nav-item"><a className="nav-link" href="#problema">Problema</a></li>
            <li className="nav-item"><a className="nav-link" href="#componentes">Componentes</a></li>
            <li className="nav-item"><a className="nav-link" href="#planes">Planes</a></li>
            <li className="nav-item"><a className="nav-link" href="#soporte">Soporte</a></li>
            <li className="nav-item"><a className="nav-link" href="#vista-fisica">Vista física</a></li>
            <li className="nav-item"><a className="nav-link" href="#contacto">Contacto</a></li>
          </ul>
        </div>
      </div>
    </nav>
  )
}
