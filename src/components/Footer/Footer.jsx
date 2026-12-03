import logoImg from '../../assets/images/logo.webp'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl, CONTACT_INFO } from '../../data/contact.js'
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  WhatsAppIcon,
} from '../Icons/SocialIcons.jsx'
import './Footer.css'

export function Footer() {
  const { t } = useLanguage()
  const whatsappHref = buildWhatsAppUrl(t.finalCta.whatsappMessage)

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <img
              src={logoImg}
              alt={t.footer.brand}
              width={400}
              height={282}
              loading="lazy"
              className="footer-logo"
            />
            <p className="footer-tagline">{t.footer.tagline}</p>
            <p className="footer-coverage">
              <span className="footer-coverage-label">{t.footer.coverageLabel}:</span>
              {t.footer.coverage}
            </p>
          </div>

          <div>
            <h2 className="footer-col-heading">{t.footer.contactHeading}</h2>
            <ul className="footer-contact-list">
              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-link"
                >
                  <WhatsAppIcon size={17} />
                  <span>{CONTACT_INFO.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  className="footer-contact-link"
                >
                  <MailIcon size={17} />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-col-heading">{t.footer.socialHeading}</h2>
            <ul className="footer-social-list">
              <li>
                <a
                  href={CONTACT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram — Laura Novoa Music"
                  className="footer-social-link"
                >
                  <InstagramIcon size={19} />
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook — Laura Novoa Violinista"
                  className="footer-social-link"
                >
                  <FacebookIcon size={19} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  )
}
