import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl } from '../../data/contact.js'
import './Hero.css'

export function Hero() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappMessage)

  return (
    <section id="hero" className="hero-section">
      <div className="container hero-content">
        <h1 className="hero-title">{t.hero.title}</h1>
        <span className="hero-hairline" aria-hidden="true" />
        <p className="hero-subtitle">{t.hero.subtitle}</p>

        <div className="hero-actions">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            {t.hero.primaryCta}
          </a>
          <a href="#servicios" className="btn-secondary-dark">
            {t.hero.secondaryCta}
          </a>
        </div>

        <div className="hero-meta">
          <p className="hero-location">{t.hero.location}</p>
          <p className="hero-media-note">{t.hero.mediaPlaceholderLabel}</p>
        </div>
      </div>
    </section>
  )
}
