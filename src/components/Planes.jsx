import BotonWhatsapp from './BotonWhatsapp.jsx'

// El "check" verde. Se escribe una vez y se usa en toda la tabla.
function Check() {
  return <i className="bi bi-check-lg icono-ok" title="Incluido"></i>
}

//Las celdas con class="celda-plan2" son las del Plan 2 (las que van con azul suave).
export default function Planes() {
  return (
    <section id="planes" className="seccion seccion-sin-arriba">
      <div className="container">
        <div className="encabezado-seccion">
          <h2>Planes</h2>
          <p>Compara y elige la instalación que se ajusta a tu espacio.</p>
        </div>

        <div className="card tabla-planes">
          <div className="table-responsive">
            <table className="table align-middle text-center mb-0">
              <thead>
                <tr>
                  <th scope="col"><span className="visually-hidden">Característica</span></th>
                  <th scope="col" className="cabecera-plan">
                    <h3>Plan 1 ESP32</h3>
                    <small>Una sola placa con todo</small>
                  </th>
                  <th scope="col" className="cabecera-plan cabecera-plan2">
                    <span className="etiqueta-destacado">Más completo</span>
                    <h3>Plan 2 ESP32</h3>
                    <small>Lectora + actuadora</small>
                  </th>
                </tr>
              </thead>

              <tbody>
                {/* ---- Precios (en verde y más grandes) ---- */}
                <tr className="fila-precio">
                  <th scope="row">
                    Pago único
                    <small>Equipo, carcasa 3D e instalación</small>
                  </th>
                  <td><span className="precio">$69.990</span></td>
                  <td className="celda-plan2"><span className="precio">$89.990</span></td>
                </tr>
                <tr className="fila-precio">
                  <th scope="row">
                    Mensualidad
                    <small>Nube, alertas, soporte y sensor</small>
                  </th>
                  <td><span className="precio">$3.990</span><span className="precio-sufijo">/ mes</span></td>
                  <td className="celda-plan2"><span className="precio">$4.990</span><span className="precio-sufijo">/ mes</span></td>
                </tr>

                {/* ---- Características ---- */}
                <tr>
                  <th scope="row">Placas ESP32</th>
                  <td><strong>1</strong></td>
                  <td className="celda-plan2"><strong>2</strong></td>
                </tr>
                <tr>
                  <th scope="row">Sensor MQ-6</th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>
                <tr>
                  <th scope="row">Buzzer y LED</th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>
                <tr>
                  <th scope="row">Pantalla OLED</th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>
                <tr>
                  <th scope="row">
                    Alarma sin internet
                    <small>El buzzer y los LED funcionan igual</small>
                  </th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>
                <tr>
                  <th scope="row">
                    Cuentas incluidas
                    <small>Con las mismas placas asociadas</small>
                  </th>
                  <td><strong>Hasta 2</strong></td>
                  <td className="celda-plan2"><strong>Hasta 3</strong></td>
                </tr>
                <tr>
                  <th scope="row">
                    App Android con alertas
                    <small>Compatible por ahora solo con Android</small>
                  </th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>
                <tr>
                  <th scope="row">Soporte por WhatsApp</th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>
                <tr>
                  <th scope="row">Cambio del sensor MQ-6</th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>

                <tr>
                  <th scope="row">Manual explicativo</th>
                  <td><Check /></td>
                  <td className="celda-plan2"><Check /></td>
                </tr>

                {/* ---- Botones (apagados hasta que coloque mi WhatsApp en config.js) ---- */}
                <tr>
                  <td></td>
                  <td>
                    <BotonWhatsapp clase="btn-outline-primary" mensaje="Hola, me interesa el Plan 1 ESP32 de Mat IoT">
                      Solicitar
                    </BotonWhatsapp>
                  </td>
                  <td className="celda-plan2">
                    <BotonWhatsapp clase="btn-primary" mensaje="Hola, me interesa el Plan 2 ESP32 de Mat IoT">
                      Solicitar
                    </BotonWhatsapp>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
