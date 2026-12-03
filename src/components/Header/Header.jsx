import { useEffect, useRef, useState } from 'react'
import logoImg from '../../assets/images/logo.webp'
import { useLanguage } from '../../context/LanguageContext.jsx'
import { buildWhatsAppUrl } from '../../data/contact.js'
import './Header.css'

export function Header() {
  const { lang, toggleLang, t } = useLanguage()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggleBtnRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        toggleBtnRef.current?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const handleCloseMenu = () => setMenuOpen(false)
  const whatsappHref = buildWhatsAppUrl(t.hero.whatsappMessage)

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        {t.a11y.skipToContent}
      </a>

      <div className="container header-inner">
        <a href="#main-content" className="header-brand">
          <img
            src={logoImg}
            alt={t.nav.brand}
            width={400}
            height={282}
            className="header-logo"
          />
        </a>

        <nav className="header-desktop-nav" aria-label={t.a11y.navLabel}>
          <ul className="header-nav-list">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="header-nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="lang-toggle"
            onClick={toggleLang}
            aria-label={t.a11y.langSwitcherLabel}
          >
            <span className={`lang-option ${lang === 'es' ? 'is-active' : ''}`}>ES</span>
            <span className="lang-divider" aria-hidden="true">|</span>
            <span className={`lang-option ${lang === 'en' ? 'is-active' : ''}`}>EN</span>
          </button>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary header-cta"
          >
            {t.nav.cta}
          </a>

          <button
            ref={toggleBtnRef}
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? t.a11y.menuClose : t.a11y.menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <>
                  <line x1="5" y1="5" x2="19" y2="19" />
                  <line x1="19" y1="5" x2="5" y2="19" />
                </>
              ) : (
                <>
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      <div id="mobile-nav-drawer" className="mobile-drawer" hidden={!menuOpen}>
        <nav className="container" aria-label={t.a11y.navLabel}>
          <ul className="mobile-nav-list">
            {t.nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={handleCloseMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mobile-cta"
            onClick={handleCloseMenu}
          >
            {t.nav.cta}
          </a>
        </nav>
      </div>
    </header>
  )
}
