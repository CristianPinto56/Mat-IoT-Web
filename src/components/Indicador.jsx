// La tarjeta blanca que se monta sobre el borde del azul
export default function Indicador() {
  return (
    <section className="indicador-seccion" aria-label="Ejemplo del indicador de nivel de gas">
      <div className="container">
        <div className="card tarjeta-indicador">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <p className="indicador-etiqueta mb-1">Nivel de gas · ESP32_Cocina</p>
              <p className="indicador-valor">
                560 <span className="badge-normal">Normal</span>
              </p>
              <div className="barra-niveles barra-niveles-grande"></div>
              <div className="indicador-escala">
                <span>Normal</span>
                <span>Cuidado</span>
                <span>Peligro</span>
              </div>
            </div>

            <div className="col-lg-5 columna-beneficios">
              <ul className="list-unstyled mb-0">
                <li><i className="bi bi-bluetooth"></i> Placas conectadas por Bluetooth</li>
                <li><i className="bi bi-phone"></i> App Android con alertas en vivo</li>
                <li><i className="bi bi-volume-up"></i> Buzzer que puedes silenciar</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
