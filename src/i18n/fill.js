// fill('Narrating “{title}” ({language})', { title: 'The Gospel V3', language: 'Yoruba' })
// -> 'Narrating “The Gospel V3” (Yoruba)'. Unknown {names} are left as they are.
export const fill = (text, values) =>
  String(text).replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match))
