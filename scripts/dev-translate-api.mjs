/*
  Local stand-in for public/api/translate.php while running `npm run dev`
  (your Mac has no PHP). Same rules, same cache folder, key from .env.
*/
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'
import { readApiKey, translateWithHypa } from './hypa.mjs'

export default function devTranslateApi(root) {
  return {
    name: 'dev-translate-api',
    configureServer(server) {
      server.middlewares.use('/api/translate.php', async (req, res) => {
        const send = (status, data) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(data))
        }
        if (req.method !== 'POST') return send(405, { error: 'Use POST' })

        let raw = ''
        for await (const chunk of req) raw += chunk
        let input
        try { input = JSON.parse(raw) } catch { return send(400, { error: 'Bad JSON' }) }
        const lang = String(input.lang ?? '')
        const text = String(input.text ?? '').trim()

        const languages = JSON.parse(readFileSync(join(root, 'public/api/languages.json'), 'utf8'))
        const allowed = JSON.parse(readFileSync(join(root, 'public/api/gospel-strings.json'), 'utf8'))
        if (!languages[lang]) return send(400, { error: 'Unknown language' })
        if (!allowed.includes(text)) return send(400, { error: 'Only the Gospel text can be translated' })

        const cacheDir = join(root, 'server-private/cache')
        mkdirSync(cacheDir, { recursive: true })
        const cacheFile = join(cacheDir, `gospel-${lang.replace(/[^A-Za-z0-9-]/g, '')}.json`)
        const cache = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {}
        if (cache[text]) return send(200, { translation: cache[text] })

        const apiKey = readApiKey(root)
        if (!apiKey) return send(500, { error: 'Translation is not set up yet (missing Hypa key in .env)' })
        try {
          const translation = await translateWithHypa(apiKey, text, languages[lang])
          const latest = existsSync(cacheFile) ? JSON.parse(readFileSync(cacheFile, 'utf8')) : {}
          latest[text] = translation
          writeFileSync(cacheFile, JSON.stringify(latest, null, 2))
          send(200, { translation })
        } catch (err) {
          send(502, { error: 'Hypa could not translate right now', detail: err.message })
        }
      })
    },
  }
}
