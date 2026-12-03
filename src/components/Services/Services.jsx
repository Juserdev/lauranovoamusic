import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl } from '../../data/contact.js'
import './Services.css'

export function Services() {
  const { t } = useLanguage()

  return (
    <section id="servicios" className="services-section">
      <div className="container">
        <div className="services-header">
          <h2 className="services-heading">{t.services.heading}</h2>
          <p className="services-intro measure">{t.services.intro}</p>
        </div>

        <ul className="services-list">
          {t.services.items.map((service) => (
            <li key={service.id} className="service-row">
              <h3 className="service-name">{service.name}</h3>

              <div className="service-details">
                <p className="service-atmosphere">{service.atmosphere}</p>
                <p className="service-ideal">
                  <span className="service-ideal-label">{t.services.idealForLabel}:</span>
                  {service.idealFor}
                </p>
              </div>

              <div className="service-action">
                <a
                  href={buildWhatsAppUrl(service.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary-light service-cta"
                  aria-label={`${t.services.ctaLabel}: ${service.name}`}
                >
                  {t.services.ctaLabel}
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
