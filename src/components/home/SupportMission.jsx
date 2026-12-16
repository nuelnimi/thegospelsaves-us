import { airplayCosts } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './SupportMission.css'

// "Support Our Mission": title, orange brush line and text on the left; "Cost For Airplays" picture on the right.
export default function SupportMission() {
  const { tr } = useLanguage()
  const text = content.home.support

  return (
    <section id="mission" className="support">
      <div className="support__left">
        <h2 className="support__title">{tr(text.title)}</h2>
        {/* Hand-drawn looking orange line */}
        <svg className="support__line" viewBox="0 0 432 14" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M3 7 C 40 3, 70 9, 110 6 S 190 4, 230 7 S 320 9, 360 6 S 410 5, 429 7"
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
        <p className="support__text">{tr(text.text)}</p>
      </div>

      <div className="support__right">
        <h3 className="support__cost-title">{tr(text.costTitle)}</h3>
        <div className="support__table-wrap">
          <img
            className="support__table"
            src={airplayCosts.image}
            alt={airplayCosts.description}
            width="988"
            height="379"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}
