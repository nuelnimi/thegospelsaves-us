/*
  Tiny text format used for all site copy:
    **bold words**   -> bold
    a new line (\n)  -> line break
  splitRichText() breaks a string into pieces. The website uses it to draw the text,
  and the translation script uses it to translate each piece on its own,
  so bold parts and line breaks survive translation.
*/
export function splitRichText(text) {
  const pieces = []
  text.split('\n').forEach((line, i) => {
    if (i > 0) pieces.push({ type: 'br' })
    line.split(/(\*\*[^*]+\*\*)/).forEach((part) => {
      if (!part) return
      const bold = part.startsWith('**') && part.endsWith('**')
      pieces.push({ type: 'text', bold, text: bold ? part.slice(2, -2) : part })
    })
  })
  return pieces
}

// Every piece of text inside a content object, ready to be translated.
export function collectStrings(value, out = new Set()) {
  if (typeof value === 'string') {
    splitRichText(value).forEach((p) => p.type === 'text' && p.text.trim() && out.add(p.text.trim()))
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectStrings(v, out))
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((v) => collectStrings(v, out))
  }
  return out
}
