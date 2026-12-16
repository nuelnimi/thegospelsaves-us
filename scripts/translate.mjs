#!/usr/bin/env node
/*
  Translates the website's text with Hypa (https://api.hypaintelligence.com).

    npm run translate -- yo ig ha      translate into Yoruba, Igbo and Hausa
    npm run translate -- yo --force    redo every Yoruba line from scratch

  - Reads the English text from src/content/en.js
  - Writes src/content/translations/<code>.json (English line -> translated line)
  - Only translates lines that are new or not yet translated, so re-running is cheap.
    You can hand-correct any line in the .json files; the script keeps your edits.

  Needs HYPA_API_KEY in a .env file in the project folder (never commit that file).
*/
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import content from '../src/content/en.js'
import { languages } from '../src/i18n/languages.js'
import { collectStrings } from '../src/content/richText.js'
import { readApiKey, translateWithHypa, translationProblem, setMinimumGap } from './hypa.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const PAUSE_MS = 6500 // stays under Hypa's free-plan limit of 10 requests a minute

async function main() {
  const args = process.argv.slice(2)
  const force = args.includes('--force')
  const codes = args.filter((a) => !a.startsWith('--'))
  if (!codes.length) {
    console.log('Say which languages, e.g.  npm run translate -- yo ig ha')
    console.log('Available:', languages.filter((l) => l.code !== 'en').map((l) => `${l.code} (${l.name})`).join(', '))
    return
  }
  const apiKey = readApiKey(root)
  if (!apiKey) {
    console.error('Missing HYPA_API_KEY. Put your key after HYPA_API_KEY= in the .env file.')
    process.exit(1)
  }
  const lines = [...collectStrings(content)]
  setMinimumGap(PAUSE_MS)

  for (const code of codes) {
    const language = languages.find((l) => l.code === code)
    if (!language || code === 'en') { console.error(`Unknown language code: ${code}`); continue }

    const file = join(root, 'src/content/translations', `${code}.json`)
    const existing = !force && existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}
    const result = {}
    // Lines already saved are kept, unless they fail the quality checks (then they are redone)
    const broken = lines.filter((line) => existing[line] && translationProblem(line, existing[line], language.name))
    for (const line of broken) delete existing[line]
    const todo = lines.filter((line) => !existing[line])
    console.log(`\n${language.name}: ${lines.length - todo.length} already done, ${todo.length} to translate` +
      (broken.length ? ` (${broken.length} redone because they looked wrong)` : ''))

    for (const line of lines) if (existing[line]) result[line] = existing[line]
    for (const [i, line] of todo.entries()) {
      process.stdout.write(`  [${i + 1}/${todo.length}] ${line.slice(0, 50)}… `)
      try {
        result[line] = await translateWithHypa(apiKey, line, language.name)
        console.log('ok')
      } catch (err) {
        console.log(`failed, left in English for now\n    ${err.message}`)
      }
      // Save after every line, so stopping halfway loses nothing
      writeFileSync(file, JSON.stringify(result, null, 2) + '\n')
    }
    writeFileSync(file, JSON.stringify(result, null, 2) + '\n')
    console.log(`Saved ${file.replace(root + '/', '')}`)
  }
}

main()
