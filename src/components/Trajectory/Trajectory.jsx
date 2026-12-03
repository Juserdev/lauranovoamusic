import { useLanguage } from '../../context/LanguageContext.jsx'
import './Trajectory.css'

export function Trajectory() {
  const { t } = useLanguage()

  return (
    <section id="trayectoria" className="section-ivory trajectory-section">
      <div className="container trajectory-grid">
        <div className="trajectory-media">
          <figure className="trajectory-frame">
            <svg
              className="trajectory-frame-emblem"
              width="38"
              height="38"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20c1.5-4 4.5-6 7-6s5.5 2 7 6" />
            </svg>
            <figcaption className="trajectory-frame-caption">
              {t.trajectory.mediaPlaceholderLabel}
            </figcaption>
          </figure>
        </div>

        <div className="trajectory-copy">
          <h2 className="trajectory-heading">{t.trajectory.heading}</h2>
          <p className="trajectory-lead measure">{t.trajectory.lead}</p>

          {t.trajectory.paragraphs.map((paragraph, index) => (
            <p key={index} className="trajectory-paragraph measure">
              {paragraph}
            </p>
          ))}

          <ul className="trajectory-highlights measure">
            {t.trajectory.highlights.map((item, index) => (
              <li key={index} className="trajectory-highlight-item">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
