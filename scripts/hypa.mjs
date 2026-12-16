/*
  Shared helpers for talking to Hypa (used by `npm run translate` and the local dev server).
  The website itself never talks to Hypa directly: in production public/api/translate.php does.
*/
import { readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const API_URL = 'https://api.hypaintelligence.com/v2/developer/mt'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

export function readApiKey(root) {
  if (process.env.HYPA_API_KEY) return process.env.HYPA_API_KEY
  const envFile = join(root, '.env')
  if (existsSync(envFile)) {
    const match = readFileSync(envFile, 'utf8').match(/^HYPA_API_KEY\s*=\s*"?([^"\n]*)"?/m)
    if (match && match[1].trim()) return match[1].trim()
  }
  return null
}

// Hypa replies as a stream of "data: {...}" lines; the translation is in choices[0].message.content
function readReply(body) {
  if (body.trimStart().startsWith('{')) {
    const json = JSON.parse(body)
    return (json.response?.translated_text ?? json.choices?.[0]?.message?.content ?? '').trim()
  }
  let text = ''
  for (const line of body.split('\n')) {
    if (!line.startsWith('data:')) continue
    const raw = line.slice(5).trim()
    if (!raw || raw === '[DONE]') continue
    let event
    try { event = JSON.parse(raw) } catch { continue }
    if (typeof event === 'string') { try { event = JSON.parse(event) } catch { continue } }
    if (event.error) throw new Error(event.error.message || JSON.stringify(event.error))
    const message = event.choices?.[0]?.message?.content
    const delta = event.choices?.[0]?.delta?.content
    if (typeof message === 'string') text = message
    else if (typeof delta === 'string') text += delta
    else if (event.response?.translated_text) text = event.response.translated_text
  }
  return text.trim()
}

// ---------- Quality checks ----------
// Machine translation sometimes goes wrong in ways we can spot without knowing the language:
// stray letters from another alphabet, an explanation instead of a translation, the same
// sentence repeated over and over, or a long paragraph shrunk to a summary.
const SCRIPTS = ['Latin', 'Cyrillic', 'Greek', 'Arabic', 'Hebrew', 'Devanagari', 'Bengali', 'Han',
  'Hiragana', 'Katakana', 'Hangul', 'Thai', 'Ethiopic', 'Tamil', 'Telugu', 'Gujarati', 'Gurmukhi',
  'Kannada', 'Malayalam', 'Sinhala', 'Khmer', 'Lao', 'Myanmar', 'Georgian', 'Armenian', 'Tibetan']
const SCRIPT_TESTS = SCRIPTS.map((name) => [name, new RegExp(`\\p{Script=${name}}`, 'u')])
const scriptGroup = (name) => (['Han', 'Hiragana', 'Katakana'].includes(name) ? 'CJK' : name)

function scriptCounts(text) {
  const counts = {}
  for (const ch of text.match(/\p{L}/gu) ?? []) {
    const found = SCRIPT_TESTS.find(([, re]) => re.test(ch))
    const group = found ? scriptGroup(found[0]) : 'Other'
    counts[group] = (counts[group] ?? 0) + 1
  }
  return counts
}

// Tidy small slips: wrapping quotes, or a full stop added where the English has none.
export function cleanTranslation(english, text) {
  let out = text.trim()
  if (/^["“«].*["”»]$/s.test(out) && !/^["“«]/.test(english)) out = out.slice(1, -1).trim()
  if (!/[.!?:;,]$/.test(english.trim())) out = out.replace(/[.。]+$/u, '').trim()
  return out
}

// Returns a reason the translation looks broken, or null if it looks fine.
// Languages written only in Latin letters: any other alphabet in the answer is junk
const LATIN_ONLY = new Set(['Yoruba', 'Igbo', 'Hausa', 'English', 'French', 'Spanish', 'Portuguese', 'Swahili', 'German', 'Italian', 'Dutch'])

export function translationProblem(english, text, targetName = '') {
  if (!text) return 'empty'
  if (text.includes('\uFFFD')) return 'garbled characters'
  // Slots like {language} or {singer} must come back exactly as they are (the site fills them in)
  const slots = (s) => (s.match(/\{\w+\}/g) ?? []).sort().join(' ')
  if (slots(english) !== slots(text)) return `the {name} slots were changed (${slots(english) || 'none'} -> ${slots(text) || 'none'})`
  // Bits of computer text glued onto words, e.g. "ForCanBeConvertedToF", "PostalCodesNL", "zaneİTESİ", '">'
  if (/\p{Ll}\p{Lu}\p{Ll}+\p{Lu}/u.test(text) || /\p{Ll}{2}[A-ZİĞŞ]{3,}/u.test(text) || /["'”]\s*>|\$[A-Z]/.test(text)) return 'computer junk glued onto the text'
  if (LATIN_ONLY.has(targetName)) {
    const other = Object.keys(scriptCounts(text)).filter((s) => s !== 'Latin')
    if (other.length) return `${other.join(', ')} letters in a Latin-alphabet language`
  }
  if (text.includes('\n') && !english.includes('\n')) return 'explanation or list instead of a translation'
  if (/\b(translat\w*|final translation|combining these)\b/i.test(text)) return 'explanation in English'
  const counts = scriptCounts(text)
  const others = Object.keys(counts).filter((s) => s !== 'Latin')
  if (others.length > 1) return `letters from several alphabets (${others.join(', ')})`
  if (others.length === 1 && (counts.Latin ?? 0) > counts[others[0]]) return `stray ${others[0]} letters`
  const words = text.toLowerCase().match(/\p{L}+/gu) ?? []
  for (let n = 3; n <= 6; n++) {
    const seen = {}
    for (let i = 0; i + n <= words.length; i++) {
      const key = words.slice(i, i + n).join(' ')
      if ((seen[key] = (seen[key] ?? 0) + 1) >= 4) return 'the same words repeated over and over'
    }
  }
  const latinOutput = (counts.Latin ?? 0) >= others.reduce((sum, s) => sum + counts[s], 0)
  if (latinOutput && english.length > 60) {
    if (text.length < english.length * 0.45) return 'much shorter than the English (summarised?)'
    if (text.length > english.length * 2.5) return 'much longer than the English'
  }
  if (english.length <= 60 && text.length > english.length * 3 + 25) return 'much longer than the English'
  return null
}

// Long paragraphs come back summarised, so they are sent a few sentences at a time.
const MAX_CHUNK = 280
export function splitForTranslation(text) {
  if (text.length <= MAX_CHUNK) return [text]
  const sentences = text.match(/[^.!?]+[.!?]+["”’]?\s*|[^.!?]+$/g) ?? [text]
  const chunks = []
  let current = ''
  for (const sentence of sentences) {
    if (current && current.length + sentence.length > MAX_CHUNK) { chunks.push(current.trim()); current = '' }
    current += sentence
  }
  if (current.trim()) chunks.push(current.trim())
  return chunks
}

// Optional pause between requests (npm run translate uses it to stay under the free plan's 10 a minute)
let minGapMs = 0
let lastRequestAt = 0
export function setMinimumGap(ms) { minGapMs = ms }

async function requestTranslation(apiKey, text, targetName, attempt = 1) {
  const waitFor = lastRequestAt + minGapMs - Date.now()
  if (waitFor > 0) await sleep(waitFor)
  lastRequestAt = Date.now()
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': apiKey, Accept: 'text/event-stream' },
    body: JSON.stringify({ provider: 'auto', text, source_lang: 'English', target_lang: targetName, stream: false }),
  })
  const body = await res.text()
  if ((res.status === 429 || res.status >= 500) && attempt < 5) {
    const wait = 2 ** attempt * 5000
    console.log(`    Hypa is busy (${res.status}); trying again in ${wait / 1000}s`)
    await sleep(wait)
    return requestTranslation(apiKey, text, targetName, attempt + 1)
  }
  if (!res.ok) throw new Error(`Hypa returned ${res.status}: ${body.slice(0, 300)}`)
  return readReply(body)
}

// Translate one short piece; asks again (up to 3 tries) if the answer fails the quality checks.
async function translateChunk(apiKey, text, targetName, tries = 3) {
  let problem = null
  for (let i = 1; i <= tries; i++) {
    const result = cleanTranslation(text, await requestTranslation(apiKey, text, targetName))
    problem = translationProblem(text, result, targetName)
    if (!problem) return result
    if (i < tries) console.log(`    looked wrong (${problem}); asking again`)
  }
  throw new Error(`Translation looked wrong (${problem}) for: ${text.slice(0, 60)}`)
}

// Translate one piece of English text into `targetName` (e.g. "Yoruba").
// Throws instead of returning a translation that looks broken, so the site shows English there.
export async function translateWithHypa(apiKey, text, targetName) {
  const parts = []
  for (const chunk of splitForTranslation(text)) parts.push(await translateChunk(apiKey, chunk, targetName))
  return parts.join(' ')
}
