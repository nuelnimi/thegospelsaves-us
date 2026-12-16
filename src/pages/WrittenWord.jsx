import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import RichText from '../components/ui/RichText.jsx'
import './WrittenWord.css'

// "Written Word Translations" page. The text lives in src/content/en.js -> writtenWord.
export default function WrittenWord() {
  // The Gospel text follows the page's own "Select Language" box (or the site language)
  const { trGospel: tr, gospelInfo, gospelStatus } = useLanguage()
  const text = content.writtenWord

  return (
    <>
      {/* The white Gospel card sits on top of the open-Bible photo, as in the design */}
      <section className="page-hero page-hero--behind-card" aria-hidden="true" />

      <section className="written-word" lang={gospelInfo?.code} dir={gospelInfo?.rtl ? 'rtl' : 'ltr'}>
        <h1 className="written-word__title">{tr(text.title)}</h1>
        <h3 className="written-word__subtitle">{tr(text.subtitle)}</h3>
        {gospelStatus.pending > 0 && (
          <p className="written-word__status" role="status">Translating into {gospelInfo?.name}…</p>
        )}
        {gospelStatus.pending === 0 && gospelStatus.failed > 0 && (
          <p className="written-word__status" role="status">
            Part of the text couldn’t be translated right now and is shown in English. Please try again later.
          </p>
        )}
        {text.paragraphs.map((paragraph, i) => (
          <p key={i}><RichText text={paragraph} translate={tr} /></p>
        ))}
      </section>
    </>
  )
}
