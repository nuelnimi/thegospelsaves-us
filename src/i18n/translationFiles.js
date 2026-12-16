import { languages, siteLanguageCodes } from './languages.js'

// Translation files, loaded only when a visitor picks that language
const files = import.meta.glob('../content/translations/*.json', { import: 'default' })

export const hasBundledTranslation = (code) => Boolean(files[`../content/translations/${code}.json`])

export const loadTranslation = (code) => files[`../content/translations/${code}.json`]?.() ?? Promise.resolve({})

// Languages for the whole-site "EN" flag button: English, Yoruba, Igbo, Hausa
export const siteLanguages = languages.filter((l) => siteLanguageCodes.includes(l.code))

// The Gospel page's "Select Language" box offers every language Hypa supports
export const availableLanguages = languages
