import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaPlay, FaPause, FaDownload } from 'react-icons/fa6'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './AudioPlayer.css'

const formatTime = (seconds) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const s = Math.floor(seconds)
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`
}

// Round red play button, times and a red progress bar.
// Only one player plays at a time: starting one pauses the others.
// The audio files are 45-second previews; when one ends, a button offers the full MP3 (downloadHref).
export default function AudioPlayer({ src, label, downloadHref }) {
  const { tr } = useLanguage()
  const audio = useRef(null)
  const [ended, setEnded] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    const pauseIfOther = (event) => {
      if (event.detail !== audio.current) audio.current?.pause()
    }
    window.addEventListener('site-audio-play', pauseIfOther)
    return () => window.removeEventListener('site-audio-play', pauseIfOther)
  }, [])

  // Read the song's length straight from the audio element (it may load before React listens)
  useEffect(() => {
    const el = audio.current
    if (!el) return
    const readLength = () => { if (Number.isFinite(el.duration)) setDuration(el.duration) }
    readLength()
    el.addEventListener('loadedmetadata', readLength)
    el.addEventListener('durationchange', readLength)
    return () => {
      el.removeEventListener('loadedmetadata', readLength)
      el.removeEventListener('durationchange', readLength)
    }
  }, [src])

  const toggle = () => {
    const el = audio.current
    if (!el || !src) return
    if (el.paused) el.play().catch(() => setPlaying(false))
    else el.pause()
  }

  const seek = (event) => {
    const time = Number(event.target.value)
    if (audio.current) audio.current.currentTime = time
    setCurrent(time)
  }

  const played = duration ? (current / duration) * 100 : 0

  return (
    <div className="audio-player">
      {src && (
        <audio
          ref={audio}
          src={src}
          preload="metadata"
          onPlay={(e) => {
            setPlaying(true)
            setEnded(false)
            window.dispatchEvent(new CustomEvent('site-audio-play', { detail: e.currentTarget }))
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setEnded(true) }}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        />
      )}

      <button
        type="button"
        className="audio-player__button"
        onClick={toggle}
        disabled={!src}
        aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
        title={src ? undefined : 'Song coming soon'}
      >
        <span>{playing ? <FaPause /> : <FaPlay className="audio-player__play-icon" />}</span>
      </button>

      <div className="audio-player__times">
        <span>{formatTime(current)}</span>
        <span>{formatTime(duration)}</span>
      </div>
      <input
        className="audio-player__bar"
        type="range"
        min="0"
        max={duration || 0}
        step="0.1"
        value={current}
        onChange={seek}
        disabled={!src || !duration}
        aria-label={`Position in ${label}`}
        style={{ '--played': `${played}%` }}
      />
      {src && <p className="audio-player__preview">{tr(content.player.preview)}</p>}
      {ended && downloadHref && (
        <Link className="audio-player__get" to={downloadHref}>
          <FaDownload aria-hidden="true" /> {tr(content.player.previewEnded)}
        </Link>
      )}
    </div>
  )
}
