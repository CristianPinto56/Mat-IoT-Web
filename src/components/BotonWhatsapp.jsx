import { linkWhatsapp } from '../config.js'

// Botón que abre WhatsApp.
//clase -> el color del botón (ej: "btn-primary")
//mensaje -> el texto que aparece escrito en WhatsApp
//children -> lo que va ESCRITO entre <BotonWhatsapp> y </BotonWhatsapp>
export default function BotonWhatsapp({ clase, mensaje, children }) {
  const enlace = linkWhatsapp(mensaje)
  const clases = `btn ${clase} d-inline-flex align-items-center justify-content-center gap-2`

  //Si Todavía no hay número: el botón se ve apagado y no hace nada
  if (enlace === null) {
    return (
      <a className={`${clases} disabled`} role="button" aria-disabled="true" tabIndex={-1}>
        {children}
      </a>
    )
  }

  //Ya hay número: botón normal que abre WhatsApp en otra pestaña
  return (
    <a className={clases} href={enlace} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}
