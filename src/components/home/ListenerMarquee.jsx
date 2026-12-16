import { FaHeadphones, FaLocationDot } from 'react-icons/fa6'
import { listenerPlays } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './ListenerMarquee.css'

// "Examples of Listeners Hearing The Gospel": two rows of cards that slide sideways
// in opposite directions, endlessly. Hovering pauses them.
export default function ListenerMarquee() {
  const { tr } = useLanguage()
  const text = content.home.listeners
  const rows = [
    listenerPlays.filter((_, i) => i % 2 === 0),
    listenerPlays.filter((_, i) => i % 2 === 1),
  ]

  const card = (play, key, hidden) => (
    <li key={key} className="listener-card" aria-hidden={hidden || undefined}>
      <p className="listener-card__who">
        <span className="listener-card__icon"><FaHeadphones aria-hidden="true" /></span>
        {play.user
          ? <span className="listener-card__user">{play.user}</span>
          : <span>{tr(text.guest)}</span>}
      </p>
      <p className="listener-card__what">
        {tr(text.heard)} <strong>“{play.song}”</strong> {tr(text.playingWith)} {play.station}
      </p>
      <p className="listener-card__where">
        <FaLocationDot aria-hidden="true" /> {play.place}
      </p>
    </li>
  )

  return (
    <section className="listeners">
      <h2 className="listeners__title heavy">{tr(text.title)}</h2>
      {rows.map((row, r) => (
        <div key={r} className={`listeners__row${r === 1 ? ' listeners__row--reverse' : ''}`}>
          {/* The cards are listed twice so the loop has no gap; the copy is hidden from screen readers */}
          <ul className="listeners__track" style={{ '--duration': `${row.length * 7}s` }}>
            {row.map((play, i) => card(play, `a${i}`, false))}
            {row.map((play, i) => card(play, `b${i}`, true))}
          </ul>
        </div>
      ))}
    </section>
  )
}
