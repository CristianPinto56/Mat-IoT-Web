
function TarjetaProblema({ icono, tono, titulo, descripcion, solucion }) {
  return (
    <div className="col-md-6 col-lg-4">
      <article className={`card h-100 tarjeta-problema tono-${tono}`}>
        <div className="card-body d-flex flex-column gap-2">
          <div className="icono-caja icono-caja-grande">
            <i className={`bi ${icono}`}></i>
          </div>
          <h3>{titulo}</h3>
          <p className="texto-suave">{descripcion}</p>

          <div className="solucion mt-auto">
            <i className="bi bi-check-lg"></i>
            <div>
              <strong>Mat IoT lo resuelve:</strong> {solucion}
            </div>
          </div>
        </div>
      </article>
    </div>
  )
}

export default function Problema() {
  return (
    <section id="problema" className="seccion">
      <div className="container">
        <div className="encabezado-seccion">
          <span className="etiqueta-seccion">El riesgo es real</span>
          <h2>El problema y cómo lo resolvemos</h2>
          <p>Una fuga de gas puede pasar desapercibida. Mat IoT la detecta y te avisa a tiempo.</p>
        </div>

        <div className="row g-4">
          <TarjetaProblema
            icono="bi-fire"
            tono="rojo"
            titulo="Incendios y explosiones"
            descripcion="El gas licuado es inflamable y una fuga puede terminar en tragedia."
            solucion="Detecta el gas a tiempo y activa la alarma antes de llegar al nivel de peligro."
          />
          <TarjetaProblema
            icono="bi-exclamation-triangle"
            tono="ambar"
            titulo="Intoxicaciones"
            descripcion="Respirar gas en espacios cerrados pone en riesgo a las personas."
            solucion="Te avisa al celular y suena el buzzer en el lugar para que reacciones."
          />
          <TarjetaProblema
            icono="bi-building"
            tono="azul"
            titulo="Hogares, empresas y PYMES"
            descripcion="Cualquier lugar donde se use o almacene gas necesita vigilancia."
            solucion="Un plan para cada espacio: una placa sola o dos placas conectadas."
          />
        </div>
      </div>
    </section>
  )
}
