import { Link } from 'react-router-dom'
import { FaFacebook, FaSquareXTwitter, FaSquareInstagram, FaSquareYoutube, FaEnvelope, FaPhone, FaLocationDot } from 'react-icons/fa6'
import { quickLinks, contact, socials, developers, ministryName } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './Footer.css'

const year = new Date().getFullYear()

const socialIcons = { facebook: FaFacebook, x: FaSquareXTwitter, instagram: FaSquareInstagram, youtube: FaSquareYoutube }

export default function Footer() {
  const { tr } = useLanguage()
  const text = content.footer

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__about">
          <Link to="/" className="site-footer__logo">
            <img src="/images/logo.png" alt={ministryName} width="61" height="61" />
          </Link>
          <p>{tr(text.about)}</p>
          <ul className="site-footer__socials">
            {socials.map(({ name, icon, href }) => {
              const Icon = socialIcons[icon]
              return (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name}><Icon /></a>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="site-footer__links">
          <h2 className="heavy">{tr(text.quickLinks)}</h2>
          <ul>
            {quickLinks.map((link) => (
              <li key={link.to}><Link to={link.to}>{tr(content.nav[link.key])}</Link></li>
            ))}
          </ul>
        </div>

        <div className="site-footer__contact">
          <h2 className="heavy">{tr(text.contactUs)}</h2>
          <ul>
            <li>
              <FaEnvelope className="site-footer__icon" />
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </li>
            <li>
              <FaPhone className="site-footer__icon" />
              <a href={contact.phoneHref}>{contact.phone}</a>
            </li>
            <li>
              <FaLocationDot className="site-footer__icon" />
              <span className="site-footer__mail-label">{tr(text.mailingAddress)}</span>
              <address>
                {contact.mailingAddress.map((line) => <span key={line}>{line}</span>)}
              </address>
            </li>
          </ul>
        </div>
      </div>

      <div className="site-footer__bottom">
        <p>© {year} {ministryName}. {tr(text.rights)}</p>
        <p>{tr(text.developedBy)} {developers}</p>
      </div>
    </footer>
  )
}
