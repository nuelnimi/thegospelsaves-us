import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { languages } from './languages.js'
import { availableLanguages, siteLanguages, loadTranslation, hasBundledTranslation } from './translationFiles.js'
import { useOnDemandTranslation } from './useOnDemandTranslation.js'

/*
  Two language choices:
  - lang:       the whole website (set by the "EN" flag button, top-left)
  - gospelLang: only the Gospel text on the Written Word page
                (set by "Translate / Select Language" on that page).
                Empty means "same as the website".
*/

const STORAGE_KEY = 'site-language'
const LanguageContext = createContext(null)

// A link like /written-word-translations?lang=yo opens in Yoruba; otherwise use the last choice
function savedLanguage() {
  const fromLink = new URLSearchParams(window.location.search).get('lang')
  const code = fromLink || localStorage.getItem(STORAGE_KEY)
  return siteLanguages.some((l) => l.code === code) ? code : 'en'
}

// Loads the translation file for a language and returns a tr() function for it
function useTranslator(code) {
  const [loaded, setLoaded] = useState({ code: 'en', dictionary: {} })

  useEffect(() => {
    if (code === 'en') return
    let cancelled = false
    loadTranslation(code).then((dictionary) => !cancelled && setLoaded({ code, dictionary }))
    return () => { cancelled = true }
  }, [code])

  return useMemo(() => {
    const dictionary = loaded.code === code ? loaded.dictionary : {}
    // tr('English text') -> the same text in this language (English if not translated yet)
    return (text) => {
      if (code === 'en' || !text) return text
      const key = text.trim()
      const found = dictionary[key]
      // Never show a translation that lost a {name} slot (it would show without the name): use English
      const slots = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join(' ')
      if (!found || slots(found) !== slots(key)) return text
      return text.replace(key, found)
    }
  }, [code, loaded])
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(savedLanguage)
  const [gospelLang, setGospelLang] = useState('')
  const effectiveGospelLang = gospelLang || lang

  const tr = useTranslator(lang)

  // Gospel text: ready-made file if there is one, otherwise translated on demand
  const gospelOnDemand = effectiveGospelLang !== 'en' && !hasBundledTranslation(effectiveGospelLang)
  const bundledGospel = useTranslator(gospelOnDemand ? 'en' : effectiveGospelLang)
  const onDemand = useOnDemandTranslation(gospelOnDemand ? effectiveGospelLang : null)
  const trGospel = gospelOnDemand ? onDemand.tr : bundledGospel

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    const info = languages.find((l) => l.code === lang)
    document.documentElement.lang = lang
    document.documentElement.dir = info?.rtl ? 'rtl' : 'ltr'
  }, [lang])

  const value = useMemo(
    () => ({
      languages: availableLanguages,
      siteLanguages,
      lang,
      setLang,
      tr,
      gospelLang,
      setGospelLang,
      gospelInfo: languages.find((l) => l.code === effectiveGospelLang),
      trGospel,
      gospelStatus: { pending: onDemand.pending, failed: onDemand.failed },
    }),
    [lang, tr, gospelLang, effectiveGospelLang, trGospel, onDemand.pending, onDemand.failed],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}
