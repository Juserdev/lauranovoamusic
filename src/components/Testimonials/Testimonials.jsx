import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl } from '../../data/contact.js'
import './Testimonials.css'

export function Testimonials() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t.testimonials.whatsappMessage)

  return (
    <section id="testimonios" className="section-ivory-alt testimonials-section">
      <div className="container">
        <div className="testimonials-header">
          <h2 className="testimonials-heading">{t.testimonials.heading}</h2>
          <p className="testimonials-intro measure">{t.testimonials.intro}</p>
        </div>

        <div className="testimonials-grid">
          {t.testimonials.slots.map((item) => (
            <article key={item.id} className="testimonial-card">
              <div className="testimonial-quote-block">
                <span className="testimonial-quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote className="testimonial-quote">{item.quote}</blockquote>
              </div>

              <div className="testimonial-author-row">
                <div className="testimonial-avatar" role="img" aria-label={item.photoAlt}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 20c1.5-3.5 4-5.5 7-5.5s5.5 2 7 5.5" />
                  </svg>
                </div>
                <div className="testimonial-meta">
                  <p className="testimonial-author">{item.author}</p>
                  <p className="testimonial-event">{item.event}</p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="testimonials-footer">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-light"
          >
            {t.testimonials.ctaLabel}
          </a>
        </div>
      </div>
    </section>
  )
}
