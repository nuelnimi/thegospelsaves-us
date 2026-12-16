import { Fragment } from 'react'
import { splitRichText } from '../../content/richText.js'
import { useLanguage } from '../../i18n/LanguageContext.jsx'

// Shows a content string in the chosen language, keeping **bold** and line breaks.
// Pass `translate` to use a different translator (e.g. the Gospel-only one).
export default function RichText({ text, translate }) {
  const { tr: siteTr } = useLanguage()
  const tr = translate ?? siteTr
  return splitRichText(text).map((piece, i) => {
    if (piece.type === 'br') return <br key={i} />
    const words = tr(piece.text)
    return piece.bold ? <strong key={i}>{words}</strong> : <Fragment key={i}>{words}</Fragment>
  })
}
