import BotonWhatsapp from './BotonWhatsapp.jsx'

export default function Contacto() {
  return (
    <section id="contacto" className="contacto">
      <div className="container">
        <h2>¿Quieres Mat IoT en tu hogar, empresa o pyme?</h2>

        <img
          className="contacto-logo"
          src="/logo-gato.png"
          alt="Logo de Mat IoT: un gato negro sobre una luna azul"
          width="230"
          height="230"
        />

        <p>Escríbenos y coordinamos la instalación.</p>

        <div className="d-flex flex-wrap justify-content-center gap-3">
          <BotonWhatsapp clase="btn-light" mensaje="Hola, quiero solicitar la instalación de Mat IoT">
            Solicitar instalación
          </BotonWhatsapp>
          <BotonWhatsapp clase="btn-outline-light" mensaje="Hola, quiero información sobre Mat IoT">
            <i className="bi bi-whatsapp"></i> WhatsApp
          </BotonWhatsapp>
        </div>
      </div>
    </section>
  )
}
