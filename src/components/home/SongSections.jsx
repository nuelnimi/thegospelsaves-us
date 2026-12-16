import { Link } from 'react-router-dom'
import { songs } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import { fill } from '../../i18n/fill.js'
import AudioPlayer from '../ui/AudioPlayer.jsx'
const logo = '/images/logo.png'
import './SongSections.css'

// One section per language (Yoruba, Hausa, Igbo): flyer on the left, title, singer and player on the right.
// Song details are in src/data/site.js -> songs. Titles and singer names are names, so they are not translated.
export default function SongSections() {
  const { tr } = useLanguage()
  return (
    <div className="song-sections">
      {songs.filter((song) => song.onHome).map((song) => (
        <section key={song.key} className="song-section" aria-label={`${song.title} (${song.language})`}>
          <div className="song-section__flyer">
            {song.flyer ? (
              <img src={song.flyer} alt={`${song.title} flyer, ${song.language}`} width="554" height="494" loading="lazy" />
            ) : (
              <div className="song-section__flyer-placeholder">
                <img src={logo} alt="" />
                <span>{song.language} flyer</span>
              </div>
            )}
          </div>

          <div className="song-section__info">
            <h2 className="song-section__title">“{song.title}”</h2>
            <p className="song-section__singer">{song.singer}</p>
            <AudioPlayer src={song.audio} label={`${song.title} by ${song.singer}`} downloadHref={`/download/${song.key}`} />
            <Link className="song-section__page-link" to={`/${song.key}`}>
              {fill(tr(content.languagePage.visitPage), { language: tr(song.language) })} →
            </Link>
          </div>
        </section>
      ))}
    </div>
  )
}
