import { Link } from 'react-router-dom'
import content from '../content/en.js'
import { useLanguage } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { tr } = useLanguage()
  return (
    <section style={{ background: 'var(--color-red)', color: '#fff', padding: '200px 20px 120px', textAlign: 'center' }}>
      <h1 className="heavy" style={{ fontSize: 48 }}>{tr(content.notFound.title)}</h1>
      <p style={{ marginTop: 20, fontSize: 20 }}><Link to="/" style={{ textDecoration: 'underline' }}>{tr(content.notFound.backHome)}</Link></p>
    </section>
  )
}
