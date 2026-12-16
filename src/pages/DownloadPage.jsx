import { useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiCheck, FiLock, FiMusic, FiClock, FiUser } from 'react-icons/fi'
import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { fill } from '../i18n/fill.js'
import PayPalButton from '../components/ui/PayPalButton.jsx'
import './DownloadPage.css'

// "Download Now" goes here (/download/<song>): pay $1 with PayPal for the MP3.
// After paying, PayPal sends the buyer to /dlx1045-verified-download/<song> (set inside PayPal).
// Layout: title in the red band; below, the flyer and song details on the left, the purchase on the right.
export default function DownloadPage({ song }) {
  const { tr } = useLanguage()
  const navigate = useNavigate()
  const text = content.downloadPage
  const goBack = () => (window.history.length > 1 ? navigate(-1) : navigate('/'))
  const values = { title: song.title, singer: song.singer, language: song.language ? tr(song.language) : '' }
  const heading = song.language ? fill(tr(text.title), values) : song.title

  const includes = [text.includesFile, text.includesNarrator, text.includesInstant, text.includesSupport]
  const details = [
    { icon: FiUser, label: text.narratedBy, value: song.singer },
    song.length && { icon: FiClock, label: text.length, value: song.length },
    { icon: FiMusic, label: text.format, value: 'MP3' },
  ].filter(Boolean)

  return (
    <div className="checkout">
      <section className="checkout__band">
        <button type="button" className="checkout__back" onClick={goBack}>
          <FiArrowLeft aria-hidden="true" /> {tr(text.back)}
        </button>
        <h1 className="checkout__title">{heading}</h1>
        <p className="checkout__subtitle">{tr(text.subtitle)}</p>
      </section>

      <section className="checkout__card">
        {/* Left: the song */}
        <div className="checkout__song">
          <img className="checkout__cover" src={song.flyer} alt={`${song.title} cover`} />
          <h2 className="checkout__song-title">“{song.title}”</h2>
          <ul className="checkout__details">
            {details.map(({ icon: Icon, label, value }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                <span>{tr(label)}</span>
                <strong>{value}</strong>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: the purchase */}
        <div className="checkout__buy">
          <p className="checkout__price">
            {tr(text.price)} <span>{tr(text.priceNote)}</span>
          </p>
          <p className="checkout__text">{tr(text.text1)}</p>

          <h3 className="checkout__includes-title">{tr(text.includesTitle)}</h3>
          <ul className="checkout__includes">
            {includes.map((line) => (
              <li key={line}><FiCheck aria-hidden="true" /> {fill(tr(line), values)}</li>
            ))}
          </ul>

          <div className="checkout__paypal">
            {song.paypalButton ? (
              <PayPalButton buttonId={song.paypalButton} loadingText={tr(text.loadingPaypal)} fallbackText={tr(text.payOnPaypal)} />
            ) : (
              <p className="checkout__soon">{tr(text.comingSoon)}</p>
            )}
          </div>

          <p className="checkout__secure"><FiLock aria-hidden="true" /> {tr(text.secure)}</p>
          <p className="checkout__note"><span aria-hidden="true">❤️</span> {tr(text.note)}</p>
        </div>
      </section>
    </div>
  )
}
