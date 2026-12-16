import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaEnvelope, FaPhone, FaLocationDot } from 'react-icons/fa6'
import { contact } from '../data/site.js'
import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import './Contact.css'

const emptyForm = { name: '', email: '', subject: '', message: '', website: '' }

// Contact page: contact details, the prayer request form, and the "Gospel to the World" band.
// The form is sent to public/api/contact.php, which emails it to the ministry.
export default function Contact() {
  const { tr } = useLanguage()
  const text = content.contact
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent | failed
  const [openedAt] = useState(() => Date.now())

  const update = (field) => (event) => setForm((f) => ({ ...f, [field]: event.target.value }))

  const send = async (event) => {
    event.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('/api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, secondsOnPage: Math.round((Date.now() - openedAt) / 1000) }),
      })
      if (!res.ok) throw new Error(`status ${res.status}`)
      setStatus('sent')
      setForm(emptyForm)
    } catch {
      setStatus('failed')
    }
  }

  const cards = [
    { icon: FaEnvelope, label: text.email, lines: [contact.email], href: `mailto:${contact.email}` },
    { icon: FaPhone, label: text.phone, lines: [contact.phone], href: contact.phoneHref },
    { icon: FaLocationDot, label: text.mailingAddress, lines: contact.mailingAddress },
  ]

  return (
    <>
      <section className="contact-hero">
        <h1 className="heavy">{tr(text.title)}</h1>
        <p>{tr(text.intro)}</p>
      </section>

      {/* Useful Information */}
      <section className="contact-info">
        <h2 className="contact__heading">{tr(text.infoTitle)}</h2>
        <p className="contact__subheading">{tr(text.infoSubtitle)}</p>
        <ul className="contact-info__cards">
          {cards.map(({ icon: Icon, label, lines, href }) => {
            const body = (
              <>
                <span className="contact-info__icon"><Icon aria-hidden="true" /></span>
                <h3>{tr(label)}</h3>
                <p>{lines.map((line) => <span key={line}>{line}</span>)}</p>
              </>
            )
            return (
              <li key={label} className="contact-info__card">
                {href ? <a href={href}>{body}</a> : <div>{body}</div>}
              </li>
            )
          })}
        </ul>
      </section>

      {/* Prayer Requests form */}
      <section className="contact-form-section">
        <h2 className="contact__heading">{tr(text.formTitle)}</h2>
        <p className="contact__subheading">{tr(text.formSubtitle)}</p>

        <form className="contact-form" onSubmit={send}>
          <div className="contact-form__row">
            <label>
              <span>{tr(text.fullName)} <abbr title={tr(text.required)}>*</abbr></span>
              <input type="text" name="name" autoComplete="name" required maxLength={100} value={form.name} onChange={update('name')} />
            </label>
            <label>
              <span>{tr(text.emailAddress)} <abbr title={tr(text.required)}>*</abbr></span>
              <input type="email" name="email" autoComplete="email" required maxLength={150} value={form.email} onChange={update('email')} />
            </label>
          </div>
          <label>
            <span>{tr(text.subject)} <abbr title={tr(text.required)}>*</abbr></span>
            <input type="text" name="subject" required maxLength={150} value={form.subject} onChange={update('subject')} />
          </label>
          <label>
            <span>{tr(text.message)} <abbr title={tr(text.required)}>*</abbr></span>
            <textarea name="message" rows={7} required maxLength={5000} value={form.message} onChange={update('message')} />
          </label>
          {/* Hidden from people; spam robots fill it in, and the server then ignores the message */}
          <label className="contact-form__trap" aria-hidden="true">
            Website <input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
          </label>

          <button type="submit" className="contact-form__send" disabled={status === 'sending'}>
            {status === 'sending' ? tr(text.sending) : tr(text.send)}
          </button>
          {status === 'sent' && <p className="contact-form__note is-ok" role="status">{tr(text.sent)}</p>}
          {status === 'failed' && (
            <p className="contact-form__note is-error" role="alert">
              {tr(text.failed)} <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          )}
        </form>
      </section>

      {/* Gospel to the World band */}
      <section className="contact-band">
        <div className="contact-band__inner">
          <p className="contact-band__eyebrow">{tr(text.bandEyebrow)}</p>
          <span className="contact-band__line" aria-hidden="true" />
          <h2 className="contact-band__title">{tr(text.bandTitle)}</h2>
          <p className="contact-band__text">{tr(text.bandText)}</p>
          <Link to="/#donate" className="contact-band__button">{tr(text.bandButton)}</Link>
        </div>
      </section>
    </>
  )
}
