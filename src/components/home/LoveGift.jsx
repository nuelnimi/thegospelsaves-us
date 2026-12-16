import { useState } from 'react'
import { loveGift } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './LoveGift.css'

// "Love Gift For Outreach Ministry": pick an amount (or type one), then "Click Donate".
export default function LoveGift() {
  const { tr } = useLanguage()
  const text = content.home.loveGift
  const [picked, setPicked] = useState(null) // one of loveGift.amounts, or null
  const [custom, setCustom] = useState('')
  const [message, setMessage] = useState('')

  const amount = picked ?? (Number(custom) > 0 ? Number(custom) : null)

  const donate = () => {
    if (!amount) return setMessage(tr(text.chooseAmount))
    if (loveGift.paypalUrl) {
      // New tab, like the airplay buttons, so the website stays open
      window.open(loveGift.paypalUrl(amount), '_blank', 'noopener')
      setMessage('')
      return
    }
    setMessage(tr(text.comingSoon))
  }

  return (
    <section id="donate" className="love-gift">
      <h2 className="love-gift__title">{tr(text.title)}</h2>

      <div className="love-gift__amounts" role="group" aria-label={tr(text.title)}>
        {loveGift.amounts.map((value) => (
          <button
            key={value}
            type="button"
            className="love-gift__option"
            aria-pressed={picked === value}
            onClick={() => { setPicked(value); setCustom(''); setMessage('') }}
          >
            ${value}
          </button>
        ))}
        <input
          className="love-gift__option love-gift__custom"
          type="number"
          inputMode="decimal"
          min="1"
          step="1"
          placeholder={tr(text.customAmount)}
          aria-label={tr(text.customAmount)}
          value={custom}
          onChange={(e) => { setCustom(e.target.value); setPicked(null); setMessage('') }}
        />
      </div>

      <button type="button" className="love-gift__donate" onClick={donate}>
        {tr(text.donate)}{amount ? ` — $${amount.toLocaleString('en-US')}` : ''}
      </button>
      {message && <p className="love-gift__message" role="status">{message}</p>}
    </section>
  )
}
