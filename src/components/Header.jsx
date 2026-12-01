
import { Link, NavLink, useLocation } from 'react-router'
import {Home as HomeIcon,Shapes,Sparkles,ChevronRight,} from 'lucide-react'

import { useLanguage } from './LanguageContext.jsx'

function BlackPixelLogo() {
  return (
    <Link to="/" className="brand" aria-label="BlackPixel - Home">
      <svg
        className="brand-logo"
        viewBox="0 0 52 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="5" y="5" width="34" height="34" rx="10" fill="#8B5CF6" />
        <rect x="12" y="12" width="9" height="9" rx="2" fill="#FF5C8A" />
        <rect x="23" y="12" width="9" height="9" rx="2" fill="#FFBD4A" />
        <rect x="12" y="23" width="9" height="9" rx="2" fill="#21C9B7" />
        <path d="M24 23.5L33 28.5L24 33.5V23.5Z" fill="white" />
        <rect x="39" y="8" width="7" height="7" rx="2" fill="#FF5C8A" />
        <rect x="42" y="19" width="6" height="6" rx="2" fill="#21C9B7" />
        <rect x="36" y="39" width="7" height="7" rx="2" fill="#FFBD4A" />
      </svg>

      <span className="brand-word">
        Black<span>Pixel</span>
      </span>
    </Link>
  )
}

function LanguageSelector() {
  const { language, changeLanguage } = useLanguage()

  return (
    <div className="language-selector" aria-label="Language selector">
      <button
        type="button"
        className={`language-option ${language === 'es' ? 'selected' : ''}`}
        onClick={() => changeLanguage('es')}
        aria-pressed={language === 'es'}
        aria-label="Cambiar idioma a español"
      >
        ES
      </button>

      <span className="language-divider" />

      <button
        type="button"
        className={`language-option ${language === 'en' ? 'selected' : ''}`}
        onClick={() => changeLanguage('en')}
        aria-pressed={language === 'en'}
        aria-label="Switch language to English"
      >
        EN
      </button>
    </div>
  )
}

function Header() {
  const location = useLocation()
  const { language, t } = useLanguage()

  const currentPage =
    location.pathname === '/creative-studio'
      ? t.navigation.creative
      : location.pathname === '/motion-lab'
        ? t.navigation.motion
        : t.navigation.home

  return (
    <header className="app-header">
      <div className="header-main">
        <BlackPixelLogo />

        <nav className="main-navigation" aria-label="Main navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <HomeIcon size={17} />
            <span>{t.navigation.home}</span>
          </NavLink>

          <NavLink
            to="/creative-studio"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Shapes size={17} />
            <span>{t.navigation.creative}</span>
          </NavLink>

          <NavLink
            to="/motion-lab"
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <Sparkles size={17} />
            <span>{t.navigation.motion}</span>
          </NavLink>
        </nav>

        <div className="header-tools">
          <div className="header-location">
            <span className="location-label">{t.navigation.location}</span>
            <ChevronRight size={14} />
            <span className="location-current">{currentPage}</span>
          </div>

          <LanguageSelector />
        </div>
      </div>
    </header>
  )
}

export default Header
