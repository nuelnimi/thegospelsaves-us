/*
  Writes two small lists that public/api/translate.php checks every request against,
  so the server only ever translates the real Gospel text into real languages
  (nobody can use it to translate their own text on your Hypa credits).

    public/api/gospel-strings.json   every piece of English Gospel text
    public/api/languages.json        language code -> English name

  Runs automatically before `npm run dev` and `npm run build`.
*/
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import content from '../src/content/en.js'
import { languages } from '../src/i18n/languages.js'
import { collectStrings } from '../src/content/richText.js'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const strings = [...collectStrings(content.writtenWord)]
const names = Object.fromEntries(languages.filter((l) => l.code !== 'en').map((l) => [l.code, l.name]))

writeFileSync(join(root, 'public/api/gospel-strings.json'), JSON.stringify(strings, null, 2) + '\n')
writeFileSync(join(root, 'public/api/languages.json'), JSON.stringify(names, null, 2) + '\n')
console.log(`Gospel text: ${strings.length} pieces, ${Object.keys(names).length} languages`)
