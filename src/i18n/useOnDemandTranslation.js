import { useEffect, useMemo, useState } from 'react'
import content from '../content/en.js'
import { collectStrings } from '../content/richText.js'

/*
  For Gospel languages that weren't translated in advance: asks our server
  (/api/translate.php, which asks Hypa once and then remembers) for each piece of
  Gospel text, and fills the page in as the answers arrive.
  Answers are also kept in the visitor's browser, so a revisit is instant.
*/

const gospelStrings = [...collectStrings(content.writtenWord)]
const PARALLEL = 3

const storageKey = (code) => `gospel-translation-${code}`
const readStored = (code) => {
  try { return JSON.parse(localStorage.getItem(storageKey(code))) || {} } catch { return {} }
}

async function fetchTranslation(lang, text) {
  const res = await fetch('/api/translate.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ lang, text }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.translation) throw new Error(data.error || `Error ${res.status}`)
  return data.translation
}

// `code` is null when no on-demand translation is needed
export function useOnDemandTranslation(code) {
  const [state, setState] = useState({ code: null, dictionary: {}, pending: 0, failed: 0 })

  useEffect(() => {
    if (!code) return
    let cancelled = false
    const dictionary = readStored(code)
    const todo = gospelStrings.filter((s) => !dictionary[s])
    let failed = 0
    setState({ code, dictionary: { ...dictionary }, pending: todo.length, failed: 0 })

    const queue = [...todo]
    const worker = async () => {
      while (queue.length && !cancelled) {
        const text = queue.shift()
        try {
          dictionary[text] = await fetchTranslation(code, text)
          localStorage.setItem(storageKey(code), JSON.stringify(dictionary))
        } catch {
          failed += 1
        }
        if (!cancelled) {
          setState((s) => ({ code, dictionary: { ...dictionary }, pending: s.pending - 1, failed }))
        }
      }
    }
    Array.from({ length: PARALLEL }, worker)
    return () => { cancelled = true }
  }, [code])

  return useMemo(() => {
    const active = code && state.code === code
    const dictionary = active ? state.dictionary : {}
    const tr = (text) => {
      if (!text) return text
      const key = text.trim()
      return dictionary[key] ? text.replace(key, dictionary[key]) : text
    }
    return { tr, pending: active ? state.pending : 0, failed: active ? state.failed : 0 }
  }, [code, state])
}
