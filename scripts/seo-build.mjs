#!/usr/bin/env node
/*
  Runs after `vite build` (part of `npm run build`).
  - Writes one HTML file per page (dist/yoruba.html, dist/download/yoruba.html ...) with that page's
    title, description, sharing picture and structured data already in <head>, so Google, WhatsApp,
    Facebook and X see them even without running JavaScript. .htaccess serves /yoruba from yoruba.html.
  - Writes dist/404.html (shown, with a real 404 status, for addresses that don't exist).
  - Writes dist/sitemap.xml and adds its address to dist/robots.txt.
*/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { seoPages, notFoundPage, headTags, siteUrl } from '../src/seo/pages.js'

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist')
const template = readFileSync(join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--seo-->')) throw new Error('dist/index.html has no <!--seo--> marker')

const escapeText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
const render = (page) =>
  template
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeText(page.title)}</title>`)
    .replace('<!--seo-->', headTags(page))

const pages = seoPages()
for (const page of pages) {
  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  mkdirSync(dirname(join(dist, file)), { recursive: true })
  writeFileSync(join(dist, file), render(page))
}
writeFileSync(join(dist, '404.html'), render(notFoundPage))

const today = new Date().toISOString().slice(0, 10)
const urls = pages
  .filter((p) => p.sitemap)
  .map((p) => `  <url>\n    <loc>${siteUrl}${p.path}</loc>\n    <lastmod>${today}</lastmod>\n    <priority>${p.path === '/' ? '1.0' : '0.8'}</priority>\n  </url>`)
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)

const robotsFile = join(dist, 'robots.txt')
const robots = readFileSync(robotsFile, 'utf8').trimEnd()
if (!robots.includes('Sitemap:')) writeFileSync(robotsFile, `${robots}\n\nSitemap: ${siteUrl}/sitemap.xml\n`)

console.log(`SEO: ${pages.length} page files, 404.html, sitemap.xml (${urls.length} addresses)`)
