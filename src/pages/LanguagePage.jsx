import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlay, FaAmazon, FaDownload } from 'react-icons/fa6'
import { ministers, gospelShopUrl } from '../data/site.js'
import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { fill } from '../i18n/fill.js'
import AudioPlayer from '../components/ui/AudioPlayer.jsx'
import '../components/home/SongSections.css'
import './LanguagePage.css'

const SLIDE_MS = 5000

// Background photos at the top fade from one to the next (stays on the first if motion is reduced)
function useSlideshow(count) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % count), SLIDE_MS)
    return () => clearInterval(timer)
  }, [count])
  return index
}

// One page per Gospel recording (/yoruba, /hausa, /igbo, /english), laid out like the
// language pages on thegospelsavesus-world.org. `song` comes from src/data/site.js -> songs.
export default function LanguagePage({ song }) {
  const { tr } = useLanguage()
  const text = content.languagePage
  const person = ministers.find((m) => m.key === song.minister)
  const bio = content.home.ministers.people[song.minister]?.bio
  const slide = useSlideshow(song.heroImages.length)
  const values = { language: tr(song.language), title: song.title }
  const external = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <>
      {/* Top: photos, title and Listen on Jango */}
      <section className="lang-hero">
        {song.heroImages.map((src, i) => (
          <span
            key={src}
            className={`lang-hero__photo${i === slide ? ' is-shown' : ''}`}
            style={{ backgroundImage: `url(${src})` }}
            aria-hidden="true"
          />
        ))}
        <div className="lang-hero__content">
          <h1 className="lang-hero__title">
            {tr(text.heroTitle)} <span>{tr(song.language)}</span>
          </h1>
          <p className="lang-hero__text">{tr(text.heroText)}</p>
          <a className="lang-hero__button" href={song.jango} {...external}>
            <FaPlay aria-hidden="true" /> {tr(text.listenJango)}
          </a>
        </div>
      </section>

      {/* The narrator */}
      <section className="lang-artist">
        <h2 className="lang-artist__title">{fill(tr(text.artistTitle), values)}</h2>
        <p className="lang-artist__subtitle">{fill(tr(text.artistSubtitle), values)}</p>
        <div className="lang-artist__card">
          {person?.photo && (
            <img className="lang-artist__photo" src={person.photo} alt={person.name} style={{ objectPosition: person.photoPosition }} />
          )}
          <h3 className="lang-artist__name">{person?.name}</h3>
          {bio && <p className="lang-artist__bio">{tr(bio)}</p>}
          <a className="lang-artist__button" href={song.jango} {...external}>
            {fill(tr(text.narrating), values)}
          </a>
        </div>
      </section>

      {/* Listen and download */}
      <section className="lang-access">
        <h2 className="lang-section-title">{tr(text.accessTitle)}</h2>
        <p className="lang-section-subtitle">{fill(tr(text.accessSubtitle), values)}</p>
        <div className="lang-access__card song-section">
          <div className="song-section__flyer">
            <img src={song.flyer} alt={`${song.title} flyer, ${song.language}`} loading="lazy" />
          </div>
          <div className="song-section__info">
            <h3 className="song-section__title">“{song.title}”</h3>
            <p className="song-section__singer">{song.singer}</p>
            <AudioPlayer src={song.audio} label={`${song.title} by ${song.singer}`} downloadHref={`/download/${song.key}`} />
          </div>
        </div>

        <h2 className="lang-section-title lang-download__title">{fill(tr(text.downloadTitle), values)}</h2>
        <Link className="lang-red-button" to={`/download/${song.key}`}>
          <FaDownload aria-hidden="true" /> {tr(text.downloadNow)}
        </Link>
      </section>

      {/* Gospel shop and Amazon */}
      <section className="lang-shop">
        <h2 className="lang-shop__title">{tr(text.shopTitle)} <span aria-hidden="true">🎵</span></h2>
        <p className="lang-shop__text">{tr(text.shopText)}</p>
        <a className="lang-red-button" href={gospelShopUrl} {...external}>{tr(text.shopButton)}</a>
      </section>

      <section className="lang-amazon">
        <div className="lang-amazon__card">
          <p className="lang-amazon__title"><FaAmazon aria-hidden="true" /> {tr(text.amazonTitle)}</p>
          <p className="lang-amazon__text">{tr(text.amazonText)}</p>
          <a className="lang-amazon__button" href={song.amazon} {...external}>{tr(text.amazonButton)}</a>
        </div>
      </section>
    </>
  )
}
