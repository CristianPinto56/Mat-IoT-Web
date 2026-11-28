// Una tarjeta de componente. Se escribe una vez y se usa 5 veces.
function TarjetaComponente({ icono, nombre, descripcion }) {
  return (
    <div className="col-6 col-md-4 col-lg">
      <article className="card h-100 tarjeta-componente">
        <div className="card-body">
          <div className="icono-caja">
            <i className={`bi ${icono}`}></i>
          </div>
          <h3>{nombre}</h3>
          <p>{descripcion}</p>
        </div>
      </article>
    </div>
  )
}

export default function Componentes() {
  return (
    <section id="componentes" className="seccion seccion-sin-arriba">
      <div className="container">
        <div className="encabezado-seccion">
          <h2>Componentes</h2>
          <p>Lo esencial del prototipo.</p>
        </div>

        <div className="row g-3 justify-content-center">
          <TarjetaComponente icono="bi-cpu" nombre="ESP32" descripcion="Microcontrolador con Wi-Fi y Bluetooth." />
          <TarjetaComponente icono="bi-wind" nombre="Sensor MQ-6" descripcion="Detecta butano y propano." />
          <TarjetaComponente icono="bi-volume-up" nombre="Buzzer" descripcion="Alarma sonora ante niveles altos." />
          <TarjetaComponente icono="bi-display" nombre="Pantalla OLED" descripcion="Muestra el estado en el equipo." />
          <TarjetaComponente icono="bi-lightbulb" nombre="LED verde y rojo" descripcion="Indican si hay peligro o no." />
        </div>
      </div>
    </section>
  )
}
