import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { content } from '../data/content.js'

const LanguageContext = createContext(null)

/**
 * Proveedor de idioma bilingüe (ES / EN) con español como valor inicial.
 * Sincroniza `<html lang>`, `document.title` y la meta descripción.
 */
export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('es')

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'es' ? 'en' : 'es'))
  }, [])

  useEffect(() => {
    const current = content[lang]
    document.documentElement.lang = lang
    document.title = current.meta.title

    const descriptionTag = document.querySelector('meta[name="description"]')
    if (descriptionTag) {
      descriptionTag.setAttribute('content', current.meta.description)
    }
  }, [lang])

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        t: content[lang],
      }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return ctx
}
