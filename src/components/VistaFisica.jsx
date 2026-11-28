// =====================================================================
//  >>> AQUÍ CAMBIAS LAS FOTOS <<<
//  Por ahora las 4 usan la imagen gris provisoria:
//      public/images/imagen_provisoria.png
//  (si tu archivo es .jpg o .webp, cambia solo la extensión en la línea de abajo)
//
//  Cuando tengas las fotos reales de la carcasa:
//  1) Cópialas a la carpeta  public/images/
//  2) En cada línea FOTO_..., reemplaza  IMAGEN_PROVISORIA  por el nombre de tu foto.
//     Ejemplo:  const FOTO_PLAN1_A = '/images/plan1-frente.jpg'
// =====================================================================
const IMAGEN_PROVISORIA = '/images/imagen_provisoria.jpg'

const FOTO_PLAN1_A = IMAGEN_PROVISORIA // Plan 1 - Frente de la carcasa
const FOTO_PLAN1_B = IMAGEN_PROVISORIA // Plan 1 - Instalado en domicilio
const FOTO_PLAN2_A = IMAGEN_PROVISORIA // Plan 2 - Placa lectora
const FOTO_PLAN2_B = IMAGEN_PROVISORIA // Plan 2 - Placa actuadora

// Muestra la imagen con su título debajo
function Foto({ src, titulo }) {
  return (
    <figure className="imagen-fisica m-0">
      <img src={src} alt={titulo} loading="lazy" />
      <figcaption>{titulo}</figcaption>
    </figure>
  )
}

export default function VistaFisica() {
  return (
    <section id="vista-fisica" className="seccion seccion-sin-arriba">
      <div className="container">
        <div className="encabezado-seccion">
          <h2>Vista física</h2>
          <p>Así se ve la carcasa del equipo ya instalado, según el plan.</p>
        </div>

        <div className="row g-4">
          {/* ---------- Plan 1 (fondo blanco) ---------- */}
          <div className="col-lg-6">
            <div className="grupo-plan">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="pill-plan pill-contorno">Plan 1 ESP32</span>
                <small className="texto-suave">Una sola placa</small>
              </div>
              <div className="row g-3">
                <div className="col-6"><Foto src={FOTO_PLAN1_A} titulo="Frente de la carcasa" /></div>
                <div className="col-6"><Foto src={FOTO_PLAN1_B} titulo="Instalado en domicilio" /></div>
              </div>
            </div>
          </div>

          {/* ---------- Plan 2 (fondo azul suave) ---------- */}
          <div className="col-lg-6">
            <div className="grupo-plan grupo-azul">
              <div className="d-flex align-items-center gap-2 mb-3">
                <span className="pill-plan pill-solida">Plan 2 ESP32</span>
                <small className="texto-suave">Lectora + actuadora</small>
              </div>
              <div className="row g-3">
                <div className="col-6"><Foto src={FOTO_PLAN2_A} titulo="Placa lectora" /></div>
                <div className="col-6"><Foto src={FOTO_PLAN2_B} titulo="Placa actuadora" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
