import heroBg from '../../assets/images/hero.webp'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl } from '../../data/contact.js'
import './Hero.css'

export function Hero() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappMessage)

  return (
    <section id="hero" className="hero-section">
      <img
        src={heroBg}
        alt=""
        width={1376}
        height={768}
        fetchPriority="high"
        loading="eager"
        className="hero-bg-image"
        aria-hidden="true"
      />
      <div className="hero-scrim" aria-hidden="true" />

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

        <p className="hero-location">{t.hero.location}</p>
      </div>
    </section>
  )
}
