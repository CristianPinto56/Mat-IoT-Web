import { GITHUB } from '../config.js'

const ICONO_GITHUB = '/github.png'

export default function Footer() {
  return (
    <footer className="pie">
      <div className="container pie-contenido d-flex flex-wrap justify-content-between align-items-center gap-3">
        <span className="d-flex align-items-center gap-2">
          <img src="/logo-gato.png" alt="" width="34" height="34" />
          Mat IoT · Proyecto Personal
        </span>
        <a
          href={GITHUB}
          target="_blank"
          rel="noopener noreferrer"
          className="d-flex align-items-center gap-2"
        >
          <img src={ICONO_GITHUB} alt="" width="34" height="34" />
          GitHub
        </a>
      </div>
    </footer>
  )
}
