/*
  Local stand-in for public/api/contact.php while running `npm run dev` (your Mac has no PHP).
  It checks the form the same way but does NOT send email: each message is written to
  server-private/cache/contact-dev-messages.jsonl so you can see what would have been sent.
*/
import { appendFileSync, mkdirSync } from 'node:fs'
import { join } from 'node:path'

export default function devContactApi(root) {
  return {
    name: 'dev-contact-api',
    configureServer(server) {
      server.middlewares.use('/api/contact.php', async (req, res) => {
        const send = (status, data) => {
          res.statusCode = status
          res.setHeader('Content-Type', 'application/json; charset=utf-8')
          res.end(JSON.stringify(data))
        }
        if (req.method !== 'POST') return send(405, { error: 'Use POST' })

        let raw = ''
        for await (const chunk of req) raw += chunk
        let input
        try { input = JSON.parse(raw) } catch { return send(400, { error: 'Bad request' }) }

        if (String(input.website ?? '').trim() || Number(input.secondsOnPage) < 3) return send(200, { ok: true })
        const field = (name) => String(input[name] ?? '').trim()
        if (!field('name') || !field('subject') || !field('message')) return send(400, { error: 'Please fill in every field' })
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field('email'))) return send(400, { error: 'Please enter a valid email address' })

        const dir = join(root, 'server-private/cache')
        mkdirSync(dir, { recursive: true })
        const entry = { at: new Date().toISOString(), name: field('name'), email: field('email'), subject: field('subject'), message: field('message') }
        appendFileSync(join(dir, 'contact-dev-messages.jsonl'), JSON.stringify(entry) + '\n')
        console.log(`  [contact form] message from ${entry.name} saved (dev mode: no email sent)`)
        send(200, { ok: true, dev: true })
      })
    },
  }
}
