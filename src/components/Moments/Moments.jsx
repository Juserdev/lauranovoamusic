import { useLanguage } from '../../context/LanguageContext.jsx'
import './Moments.css'

export function Moments() {
  const { t } = useLanguage()

  return (
    <section id="momentos" className="section-ivory-alt moments-section">
      <div className="container">
        <div className="moments-header">
          <h2 className="moments-heading">{t.moments.heading}</h2>
          <p className="moments-intro measure">{t.moments.intro}</p>
        </div>

        <ol className="moments-list">
          {t.moments.items.map((moment) => (
            <li key={moment.id} className="moment-item">
              <h3 className="moment-title">{moment.title}</h3>
              <p className="moment-description">{moment.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
