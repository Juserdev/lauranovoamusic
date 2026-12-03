export const CONTACT_INFO = {
  brand: 'Laura Novoa Music',
  whatsappPhone: '573006904590',
  whatsappDisplay: '+57 300 690 4590',
  email: 'reservas@lauranovoamusic.com',
  instagramUrl: 'https://www.instagram.com/lauranovoamusic/',
  facebookUrl: 'https://www.facebook.com/p/Laura-Novoa-Violinista-100082767642595/',
}

/**
 * Construye el enlace oficial de WhatsApp con codificación URL segura.
 * @param {string} message
 * @returns {string}
 */
export function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONTACT_INFO.whatsappPhone}?text=${encodeURIComponent(message)}`
}
