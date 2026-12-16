import { jango } from '../../data/site.js'
import content from '../../content/en.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'
import './JangoSection.css'

// Red section: the group's Jango page, a short description and a link to Jango.
export default function JangoSection() {
  const { tr } = useLanguage()
  const text = content.home.jango

  return (
    <section className="jango">
      <div className="jango__card">
        <a href={jango.url} target="_blank" rel="noopener noreferrer" className="jango__image">
          <img src={jango.image} alt={`${jango.groupName} on Jango`} width="1600" height="612" loading="lazy" />
        </a>
        <h2 className="jango__title">{jango.groupName}</h2>
        <p className="jango__text">{tr(text.text)}</p>
        <a href={jango.url} target="_blank" rel="noopener noreferrer" className="jango__button">
          {tr(text.button)}
        </a>
        <div className="jango__note">
          <strong>{tr(text.noteLabel)}</strong>
          <p>{tr(text.note)}</p>
        </div>
      </div>
    </section>
  )
}
