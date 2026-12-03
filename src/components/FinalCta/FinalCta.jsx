import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl, CONTACT_INFO } from '../../data/contact.js'
import { MailIcon, WhatsAppIcon } from '../Icons/SocialIcons.jsx'
import './FinalCta.css'

export function FinalCta() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t.finalCta.whatsappMessage)

  return (
    <section id="contacto" className="section-dark final-cta-section">
      <div className="container final-cta-inner">
        <h2 className="final-cta-heading">{t.finalCta.heading}</h2>
        <p className="final-cta-body">{t.finalCta.body}</p>

        <div className="final-cta-actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <WhatsAppIcon size={18} />
            <span>{t.finalCta.whatsappCta}</span>
          </a>

          <a href={`mailto:${CONTACT_INFO.email}`} className="btn-secondary-dark">
            <MailIcon size={18} />
            <span>{t.finalCta.emailCta}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
