import { useLanguage } from '../../context/LanguageContext.jsx'
import './Gallery.css'

export function Gallery() {
  const { t } = useLanguage()

  return (
    <section id="galeria" className="section-ivory gallery-section">
      <div className="container">
        <div className="gallery-header">
          <h2 className="gallery-heading">{t.gallery.heading}</h2>
          <p className="gallery-intro measure">{t.gallery.intro}</p>
        </div>

        <div className="gallery-bento">
          {t.gallery.slots.map((slot, index) => (
            <figure
              key={slot.id}
              className={`gallery-slot gallery-slot--${index + 1}`}
            >
              <div className="gallery-frame">
                <svg
                  className="gallery-frame-icon"
                  width="30"
                  height="30"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="1.5" />
                  <circle cx="8.5" cy="10.5" r="1.5" />
                  <path d="M21 16l-5-5-6 6-2-2-5 4" />
                </svg>
                <figcaption className="gallery-frame-title">{slot.title}</figcaption>
                <p className="gallery-frame-caption">{slot.caption}</p>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
