import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl } from '../../data/contact.js'
import { WhatsAppIcon } from '../Icons/SocialIcons.jsx'
import './FloatingWhatsApp.css'

export function FloatingWhatsApp() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t.floatingWhatsApp.whatsappMessage)

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.floatingWhatsApp.label}
      className="floating-whatsapp"
    >
      <WhatsAppIcon size={19} />
      <span>WhatsApp</span>
    </a>
  )
}
