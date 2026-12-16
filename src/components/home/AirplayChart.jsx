import { FaMusic, FaPause, FaCross, FaStar } from 'react-icons/fa6'
import { airplayTiers } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './AirplayChart.css'

const icons = { music: FaMusic, pause: FaPause, cross: FaCross, star: FaStar }

// "Radio Airplay Chart": one card per support level, each with its own "Click" button.
export default function AirplayChart() {
  const { tr } = useLanguage()
  const text = content.home.airplayChart

  return (
    <section id="airplay-chart" className="airplay-chart">
      <h2 className="airplay-chart__title">{tr(text.title)}</h2>
      <span className="airplay-chart__underline" aria-hidden="true" />
      <p className="airplay-chart__subtitle">{tr(text.subtitle)}</p>

      <ul className="airplay-chart__cards">
        {airplayTiers.map((tier) => {
          const Icon = icons[tier.icon]
          return (
            <li key={tier.key} className="airplay-card">
              <span className="airplay-card__icon" style={{ background: tier.color }}>
                <Icon aria-hidden="true" />
              </span>
              <h3 className="airplay-card__name">{tier.name}</h3>
              <p className="airplay-card__price">${tier.price}</p>
              <p className="airplay-card__label">{tr(text.labels[tier.key])}</p>
              {/* Opens the PayPal donation for this amount in a new tab, so the site stays open */}
              <a
                className="airplay-card__button"
                href={tier.payLink ?? '#airplay-chart'}
                {...(tier.payLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                aria-label={`${tr(text.button)}: ${tier.name}, $${tier.price}`}
              >
                {tr(text.button)}
              </a>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
