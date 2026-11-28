import BotonWhatsapp from './BotonWhatsapp.jsx'

export default function Soporte() {
  return (
    <section id="soporte" className="seccion seccion-sin-arriba">
      <div className="container">
        <div className="encabezado-seccion">
          <h2>Soporte y mantención</h2>
          <p>No te dejamos solo después de la instalación.</p>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <article className="card h-100 tarjeta-soporte">
              <div className="card-body d-flex gap-3 align-items-start">
                <div className="icono-caja icono-caja-grande flex-shrink-0">
                  <i className="bi bi-arrow-repeat"></i>
                </div>
                <div>
                  <span className="badge-incluido">Incluido en tu mensualidad</span>
                  <h3>Cambio del sensor</h3>
                  <p>
                    Revisamos y reemplazamos el sensor MQ-6 para que las lecturas sigan siendo
                    confiables con el paso del tiempo.
                  </p>
                </div>
              </div>
            </article>
          </div>

          <div className="col-md-6">
            <article className="card h-100 tarjeta-soporte">
              <div className="card-body d-flex gap-3 align-items-start">
                <div className="icono-caja icono-caja-grande flex-shrink-0">
                  <i className="bi bi-chat-dots"></i>
                </div>
                <div>
                  <span className="badge-incluido">Incluido en tu mensualidad</span>
                  <h3>Atención por WhatsApp</h3>
                  <p>
                    Escríbenos para consultas, dudas o cualquier problema que tengas con tu equipo
                    o con la app.
                  </p>
                  <BotonWhatsapp clase="btn-whatsapp" mensaje="Hola, necesito ayuda con mi equipo Mat IoT">
                    <i className="bi bi-whatsapp"></i> Escribir por WhatsApp
                  </BotonWhatsapp>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  )
}
