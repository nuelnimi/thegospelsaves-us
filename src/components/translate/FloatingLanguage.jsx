import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import Flag from './Flag.jsx'
import './FloatingLanguage.css'

// The white "🇺🇸 EN ^" box pinned to the top-left corner.
export default function FloatingLanguage() {
  const { lang, setLang, siteLanguages: languages } = useLanguage()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const active = languages.find((l) => l.code === lang) ?? languages[0]

  useEffect(() => {
    const close = (e) => ref.current && !ref.current.contains(e.target) && setOpen(false)
    document.addEventListener('click', close)
    return () => document.removeEventListener('click', close)
  }, [])

  const choose = (code) => {
    setLang(code)
    setOpen(false)
  }

  return (
    <div className="float-lang" ref={ref}>
      {open && (
        <ul className="float-lang__menu">
          {languages.map((l) => (
            <li key={l.code}>
              <button type="button" onClick={() => choose(l.code)}>
                <Flag code={l.flag} width={24} /> {l.name}
              </button>
            </li>
          ))}
        </ul>
      )}
      <button
        type="button"
        className="float-lang__toggle"
        aria-label="Change language"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <Flag code={active.flag} />
        <span className="float-lang__code">{active.code.toUpperCase()}</span>
        <svg className={`float-lang__caret ${open ? '' : 'is-up'}`} viewBox="0 0 12 8" width="12" height="8">
          <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
    </div>
  )
}
