import { useEffect, useRef, useState } from 'react'
import { FaPlay, FaPause } from 'react-icons/fa6'

// Round white play/pause button on a home card. Plays the card's song in place.
// Like the other players, starting it pauses any other song on the page.
export default function CardPlayButton({ src, label, className }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const pauseIfOther = (event) => {
      if (event.detail !== audio.current) audio.current?.pause()
    }
    window.addEventListener('site-audio-play', pauseIfOther)
    return () => window.removeEventListener('site-audio-play', pauseIfOther)
  }, [])

  const toggle = () => {
    const el = audio.current
    if (!el) return
    if (el.paused) el.play().catch(() => setPlaying(false))
    else el.pause()
  }

  return (
    <>
      {src && (
        <audio
          ref={audio}
          src={src}
          preload="none"
          onPlay={(e) => {
            setPlaying(true)
            window.dispatchEvent(new CustomEvent('site-audio-play', { detail: e.currentTarget }))
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setPlaying(false)}
        />
      )}
      <button
        type="button"
        className={className}
        onClick={toggle}
        disabled={!src}
        aria-label={`${playing ? 'Pause' : 'Play'} ${label}`}
        title={src ? undefined : 'Song coming soon'}
      >
        {playing ? <FaPause aria-hidden="true" /> : <FaPlay aria-hidden="true" className="is-play" />}
      </button>
    </>
  )
}
