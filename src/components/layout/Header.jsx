import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { navLinks } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import FloatingLanguage from '../translate/FloatingLanguage.jsx'
import SelectLanguage from '../translate/SelectLanguage.jsx'
import './Header.css'

// Transparent nav bar that sits on top of each page's hero section.
export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { tr } = useLanguage()
  const onGospelPage = useLocation().pathname === '/written-word-translations'

  return (
    <>
      <FloatingLanguage />
      <header className={`site-header ${menuOpen ? 'is-open' : ''}`}>
        <div className="site-header__inner">
          <div className="site-header__left" />
          <nav className="site-nav" aria-label="Main">
            <ul>
              {navLinks.map((link) => {
                // Links to a home page section (/#mission) are plain links, so they don't all show as "current page"
                const Tag = link.to.includes('#') ? Link : NavLink
                return (
                  <li key={link.to}>
                    <Tag to={link.to} end className="heavy" onClick={() => setMenuOpen(false)}>{tr(content.nav[link.key])}</Tag>
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="site-header__right">
            {onGospelPage && <SelectLanguage />}
          </div>
          <button
            type="button"
            className="site-header__burger"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>
    </>
  )
}
