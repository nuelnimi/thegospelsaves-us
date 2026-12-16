import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './SelectLanguage.css'

// "Translate" + "🌐 Select Language": shown only on the Written Word page,
// it translates just the Gospel text (the EN flag button translates the whole site).
export default function SelectLanguage() {
  const { gospelLang, setGospelLang, tr, languages } = useLanguage()

  return (
    <div className="select-lang">
      <span className="select-lang__label">{tr(content.nav.translate)}</span>
      <label className="select-lang__box">
        <svg className="select-lang__globe" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
          <defs>
            <radialGradient id="globe-sea" cx="35%" cy="30%" r="75%">
              <stop offset="0" stopColor="#7fd3f7" />
              <stop offset="1" stopColor="#1a7bc0" />
            </radialGradient>
          </defs>
          <circle cx="12" cy="12" r="11" fill="url(#globe-sea)" />
          <path d="M5 7c2-1 3 1 5 0s2 2 1 3-3 0-3 2 2 3 1 5-3-1-4-3-1-5 0-7zM14 4c2 0 4 2 5 4s-1 2-2 1-2 1-3 0 0-2-1-3 0-2 1-2zM15 14c1-1 3 0 3 2s-2 3-3 2-1-3 0-4z" fill="#5bb043" />
        </svg>
        <select
          aria-label="Select Language"
          value={gospelLang}
          onChange={(e) => setGospelLang(e.target.value)}
        >
          <option value="">{tr(content.nav.selectLanguage)}</option>
          {languages.map((l) => (
            <option key={l.code} value={l.code}>{l.name}</option>
          ))}
        </select>
      </label>
    </div>
  )
}
