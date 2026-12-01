import {createContext,useContext,useEffect,useState,} from 'react'
import translations from '../data/translations.js'

const LanguageContext = createContext(null)

function getInitialLanguage() {
  try {
    const savedLanguage = localStorage.getItem('blackpixel-language')

    return savedLanguage === 'en' ? 'en' : 'es'
  } catch {
    return 'es'
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState(getInitialLanguage)
  
  useEffect(() => {
  document.documentElement.lang = language
}, [language])

  const changeLanguage = (newLanguage) => {
    if (newLanguage !== 'es' && newLanguage !== 'en') return

    setLanguage(newLanguage)

    try {
      localStorage.setItem('blackpixel-language', newLanguage)
    } catch {
      // La aplicación sigue funcionando aunque el almacenamiento no esté disponible.
    }
  }

  const t = translations[language]

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error(
      'useLanguage debe utilizarse dentro de LanguageProvider'
    )
  }

  return context
}
