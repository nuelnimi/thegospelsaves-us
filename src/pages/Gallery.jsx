import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'
import Ministers from '../components/home/Ministers.jsx'
import './Gallery.css'

// "Gallery" page: the ministers' cards (Yoruba, Igbo, Hausa, English).
export default function Gallery() {
  const { tr } = useLanguage()

  return (
    <>
      <section className="gallery-hero">
        <h1 className="heavy">{tr(content.home.ministers.title)}</h1>
      </section>
      <Ministers showTitle={false} />
    </>
  )
}
