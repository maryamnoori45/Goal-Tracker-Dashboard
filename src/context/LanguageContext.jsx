import React, { createContext, useContext, useState, useEffect } from 'react'
import en from '../i18n/en'
import fa from '../i18n/fa'

const LanguageContext = createContext()
export const useLanguage = () => useContext(LanguageContext)

const translations = { en, fa }

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('language') || 'en'
  })

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr'
    document.documentElement.lang = language
  }, [language])

  const t = (path) => {
    const keys = path.split('.')
    let value = translations[language]
    for (const key of keys) {
      if (value === undefined) return path
      value = value[key]
    }
    return value || path
  }

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage: () => setLanguage(language === 'en' ? 'fa' : 'en'), t }}>
      {children}
    </LanguageContext.Provider>
  )
}