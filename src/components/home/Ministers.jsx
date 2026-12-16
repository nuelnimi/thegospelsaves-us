import { Link } from 'react-router-dom'
import { FiMapPin, FiCalendar, FiMusic, FiUser, FiArrowRight } from 'react-icons/fi'
import { ministers, languageSongs } from '../../data/site.js'
import { fill } from '../../i18n/fill.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './Ministers.css'

// "Meet the Ministers": four cards, two per row (Yoruba, Igbo, Hausa, English). Shown on the home page and on the Gallery page.
// showTitle: false when the page already has the title at the top.
export default function Ministers({ showTitle = true }) {
  const { tr } = useLanguage()
  const text = content.home.ministers

  return (
    <section id="ministers" className={`ministers${showTitle ? '' : ' ministers--no-title'}`}>
      {showTitle && (
        <>
          <h2 className="ministers__title">{tr(text.title)}</h2>
          <span className="ministers__underline" aria-hidden="true" />
        </>
      )}

      <div className="ministers__grid">
        {ministers.map((person) => {
          const info = text.people[person.key]
          const song = languageSongs.find((s) => s.minister === person.key)
          return (
            <article key={person.key} className="minister">
              <div className="minister__photo">
                {person.photo
                  ? <img src={person.photo} alt={person.name} loading="lazy" style={{ objectPosition: person.photoPosition }} />
                  : <FiUser className="minister__placeholder" aria-hidden="true" />}
                <div className="minister__caption">
                  <h3 className="minister__name">{person.name}</h3>
                  <p className="minister__role">{tr(info.role)}</p>
                </div>
              </div>

              <div className="minister__body">
                <ul className="minister__meta">
                  <li><FiMapPin aria-hidden="true" /> {tr(info.location)}</li>
                  <li><FiCalendar aria-hidden="true" /> {person.since} - {tr(text.present)}</li>
                </ul>

                <h4 className="minister__heading">{tr(text.culturalGroup)}</h4>
                <span className="minister__pill">{tr(info.group)}</span>

                <div className="minister__track">
                  <div>
                    <h4 className="minister__track-title">{tr(text.featuredTrack)}</h4>
                    <p className="minister__track-name">{info.track}</p>
                  </div>
                  <span className="minister__track-length">
                    <FiMusic aria-hidden="true" /> {person.trackLength}
                  </span>
                </div>

                <h4 className="minister__heading">{tr(text.biography)}</h4>
                <p className="minister__bio">{tr(info.bio)}</p>
                {song && (
                  <Link className="minister__page-link" to={`/${song.key}`}>
                    {fill(tr(content.languagePage.visitPage), { language: tr(song.language) })} <FiArrowRight aria-hidden="true" />
                  </Link>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}
