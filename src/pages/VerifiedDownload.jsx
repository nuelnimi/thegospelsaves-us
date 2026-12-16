import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaDownload } from 'react-icons/fa6'
import { contact } from '../data/site.js'
import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import { fill } from '../i18n/fill.js'
import './DownloadPage.css'

const WAIT_SECONDS = 10

// PayPal sends buyers here after paying (/dlx1045-verified-download/<song>; the address is set
// inside each PayPal payment link, so it must not change). After a short countdown the server
// hands out a private download link that expires (see public/api/download-link.php).
export default function VerifiedDownload({ song }) {
  const { tr } = useLanguage()
  const text = content.verifiedDownload
  const [seconds, setSeconds] = useState(WAIT_SECONDS)
  const [link, setLink] = useState(null)
  const [problem, setProblem] = useState(null) // null | 'failed' | 'missing'

  // Ask the server for a download link while the countdown runs
  useEffect(() => {
    let cancelled = false
    fetch('/api/download-link.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ song: song.key }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}))
        if (cancelled) return
        if (res.ok && data.url) setLink(data.url)
        else setProblem(data.error === 'missing' ? 'missing' : 'failed')
      })
      .catch(() => !cancelled && setProblem('failed'))
    return () => { cancelled = true }
  }, [song.key])

  useEffect(() => {
    if (seconds <= 0) return
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000)
    return () => clearTimeout(timer)
  }, [seconds])

  const ready = seconds <= 0
  const email = <a href={`mailto:${contact.email}`}>{contact.email}</a>

  return (
    <section className="pay-page">
      <div className="pay-page__card">
        <p className="verified__emoji" aria-hidden="true">🎉</p>
        <h1 className="pay-page__title">{tr(text.title)}</h1>
        <p className="pay-page__subtitle">{song.title}{song.language ? ` (${tr(song.language)})` : ''}</p>

        {!ready && (
          <>
            <p className="pay-page__text">{tr(text.preparing)}</p>
            <p className="pay-page__text" aria-live="polite">{fill(tr(text.wait), { seconds })}</p>
            <div className="verified__progress" aria-hidden="true">
              <span style={{ width: `${((WAIT_SECONDS - seconds) / WAIT_SECONDS) * 100}%` }} />
            </div>
          </>
        )}

        {ready && link && (
          <>
            <a className="verified__button" href={link}>
              <FaDownload aria-hidden="true" /> {tr(text.button)}
            </a>
            <p className="pay-page__note">{tr(text.again)} {tr(text.expires)}</p>
          </>
        )}

        {ready && problem && (
          <p className="verified__help" role="alert">{tr(text[problem])} {email}</p>
        )}

        {ready && !link && !problem && <p className="pay-page__text">{tr(text.preparing)}</p>}

        <Link className="verified__home" to="/">{tr(text.home)}</Link>
      </div>
    </section>
  )
}
