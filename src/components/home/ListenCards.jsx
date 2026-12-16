import { Link } from 'react-router-dom'
import { FaDownload } from 'react-icons/fa6'
import CardPlayButton from './CardPlayButton.jsx'
import { homeCards } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './ListenCards.css'

// Section under the home hero: one card per song/message, each with a Download Now button.
// The hero's "Listen Now" button scrolls down to here (#listen).
export default function ListenCards() {
  const { tr } = useLanguage()
  const text = content.home

  return (
    <section id="listen" className="listen-cards">
      {homeCards.map((card) => {
        const words = text.cards[card.key]
        return (
          <article key={card.key} className="listen-card">
            <div
              className="listen-card__media"
              style={{ backgroundColor: card.placeholderColor }}
            >
              {card.image && (
                <>
                  {/* the whole flyer, over a soft blurred copy of itself that fills the wide frame */}
                  <span className="listen-card__blur" style={{ backgroundImage: `url(${card.image})` }} aria-hidden="true" />
                  <img src={card.image} alt="" loading="lazy" />
                </>
              )}
              <CardPlayButton className="listen-card__play" src={card.audio} label={tr(words.title)} />
            </div>
            <div className="listen-card__body">
              <h2 className="listen-card__title heavy">{tr(words.title)}</h2>
              <p className="listen-card__text">{tr(words.text)}</p>
              <Link className="listen-card__button" to={card.download}>
                <FaDownload aria-hidden="true" /> {tr(text.downloadNow)}
              </Link>
            </div>
          </article>
        )
      })}
    </section>
  )
}
