import { createContext, useContext, useMemo, useState } from 'react'
import { translations } from '../i18n/translations'
import { LANGUAGE_STORAGE_KEY } from '../lib/constants'

const LanguageContext = createContext(null)

function readInitialLanguage() {
  if (typeof window === 'undefined') return 'en'
  const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY)
  if (stored && translations[stored]) return stored
  return 'en'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(readInitialLanguage)

  const value = useMemo(() => {
    const setLanguage = (next) => {
      if (!translations[next]) return
      localStorage.setItem(LANGUAGE_STORAGE_KEY, next)
      setLanguageState(next)
    }

    return {
      language,
      setLanguage,
      t: translations[language],
    }
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider')
  }
  return context
}
