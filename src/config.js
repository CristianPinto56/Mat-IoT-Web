export const WHATSAPP = '' //Ej 56912345678 cuando compre la sim

export const GITHUB = 'https://github.com/CristianPinto56'

// Arma el link de WhatsApp. Devuelve null si todavía no hay número.
export function linkWhatsapp(mensaje) {
  if (WHATSAPP === '') return null
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}
