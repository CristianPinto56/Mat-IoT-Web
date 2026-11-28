export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          {/* Columna izquierda: textos y botones */}
          <div className="col-lg-7">
            <span className="etiqueta-hero">Proyecto Inacap · Aplicaciones Móviles IoT</span>
            <h1 className="hero-titulo">Detecta fugas de gas licuado antes de que sea tarde</h1>
            <p className="hero-texto">
              Sensor MQ-6 con ESP32 y una app Android que te avisa en tiempo real.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <a href="#planes" className="btn btn-light btn-lg">Ver los planes</a>
              <a href="#componentes" className="btn btn-outline-light btn-lg">Cómo funciona</a>
            </div>
            <p className="hero-aviso">
              <i className="bi bi-android2"></i> Compatible por ahora solo con Android
            </p>
          </div>

          {/* Columna derecha: capturas REALES de la app dentro de marcos de celular */}
          <div className="col-lg-5 d-flex flex-column align-items-center">
            <div className="celulares">
              <img
                className="celular"
                src="/images/app-placas.webp"
                alt="Pantalla de placas conectadas de la app Mat IoT"
                width="408"
                height="903"
              />
              <img
                className="celular celular-bajo"
                src="/images/app-detalle.webp"
                alt="Pantalla de detalle con el indicador de peligrosidad y las lecturas recientes"
                width="403"
                height="904"
              />
            </div>
            <p className="celulares-leyenda">Interfaz real de la app Mat IoT</p>
          </div>
        </div>
      </div>
    </section>
  )
}
