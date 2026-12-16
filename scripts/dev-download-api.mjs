/*
  Local stand-in for public/api/download-link.php and public/api/download.php while running
  `npm run dev` (your Mac has no PHP). Same rules: links last 2 hours and 5 downloads.
  The song list is read from server-private/song-files.php so both stay in step.
*/
import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import { join } from 'node:path'

function readSongFiles(root) {
  const php = readFileSync(join(root, 'server-private/song-files.php'), 'utf8')
  const songs = {}
  for (const m of php.matchAll(/'(\w+)'\s*=>\s*\['file'\s*=>\s*'([^']+)',\s*'name'\s*=>\s*'([^']+)'\]/g)) {
    songs[m[1]] = { file: m[2], name: m[3] }
  }
  return songs
}

export default function devDownloadApi(root) {
  const tokens = new Map()
  const json = (res, status, data) => {
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(data))
  }

  return {
    name: 'dev-download-api',
    configureServer(server) {
      server.middlewares.use('/api/download-link.php', async (req, res) => {
        if (req.method !== 'POST') return json(res, 405, { error: 'Use POST' })
        let raw = ''
        for await (const chunk of req) raw += chunk
        let song = ''
        try { song = String(JSON.parse(raw).song ?? '') } catch { /* bad body */ }
        const songs = readSongFiles(root)
        if (!songs[song]) return json(res, 404, { error: 'unknown' })
        if (!existsSync(join(root, 'server-private/songs', songs[song].file))) return json(res, 404, { error: 'missing' })
        const token = randomBytes(24).toString('hex')
        tokens.set(token, { song, expires: Date.now() + 2 * 3600 * 1000, uses: 0 })
        json(res, 200, { url: `/api/download.php?t=${token}` })
      })

      server.middlewares.use('/api/download.php', (req, res) => {
        const token = new URL(req.url, 'http://localhost').searchParams.get('t') ?? ''
        const data = tokens.get(token)
        const songs = readSongFiles(root)
        if (!data || data.expires < Date.now() || data.uses >= 5 || !songs[data.song]) {
          res.statusCode = 410
          return res.end('This download link is not valid or has expired.')
        }
        data.uses += 1
        const { file, name } = songs[data.song]
        const path = join(root, 'server-private/songs', file)
        res.setHeader('Content-Type', 'audio/mpeg')
        res.setHeader('Content-Length', statSync(path).size)
        res.setHeader('Content-Disposition', `attachment; filename="${name}"; filename*=UTF-8''${encodeURIComponent(name)}`)
        createReadStream(path).pipe(res)
      })
    },
  }
}
