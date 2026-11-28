import { useState } from 'react'

//Botón redondo (abajo a la derecha) para cambiar entre modo claro y oscuro
export default function BotonTema() {
  //Partimos leyendo qué tema dejó puesto el <html> (lo decide el script de index.html)
  const [oscuro, setOscuro] = useState(
    document.documentElement.getAttribute('data-bs-theme') === 'dark',
  )

  function cambiarTema() {
    const nuevoOscuro = !oscuro
    const tema = nuevoOscuro ? 'dark' : 'light'

    setOscuro(nuevoOscuro)                                      //actualiza el ícono
    document.documentElement.setAttribute('data-bs-theme', tema) //Bootstrap cambia los colores
    localStorage.setItem('tema-matiot', tema)                    //recuerda la elección
  }

  return (
    <button
      type="button"
      className="btn btn-tema position-fixed bottom-0 end-0 m-3 rounded-circle"
      onClick={cambiarTema}
      aria-label={oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      <i className={oscuro ? 'bi bi-sun' : 'bi bi-moon'}></i>
    </button>
  )
}
