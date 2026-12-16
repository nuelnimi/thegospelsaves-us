// Search-engine and social-sharing details for every page: title, description, picture,
// whether Google may list it, and structured data (JSON-LD) that explains the page to search engines.
// Used in two places:
//   - in the browser (src/seo/Seo.jsx) when moving between pages, and
//   - at build time (scripts/seo-build.mjs), which writes one HTML file per page with these tags
//     already inside, so WhatsApp / Facebook / X previews and search engines see them without JavaScript.
import { songs, languageSongs, contact, ministryName } from '../data/site.js'

export const siteUrl = 'https://thegospelsavesus-nigeria.org'
export const siteName = 'The Gospel Saves Us Nigeria'
const orgName = ministryName || 'God Will Provide Outreach Ministry'

const languageCodes = { Yoruba: 'yo', Igbo: 'ig', Hausa: 'ha', English: 'en' }
const isoDuration = (length) => {
  const [m, s] = String(length || '0:00').split(':').map(Number)
  return `PT${m}M${s}S`
}

const organization = {
  '@type': 'Organization',
  '@id': `${siteUrl}/#organization`,
  name: orgName,
  alternateName: siteName,
  url: `${siteUrl}/`,
  logo: `${siteUrl}/icon-512.png`,
  email: contact.email,
  telephone: '+1-404-709-9620',
  address: {
    '@type': 'PostalAddress',
    postOfficeBoxNumber: '213',
    addressLocality: 'Fairburn',
    addressRegion: 'GA',
    postalCode: '30213',
    addressCountry: 'US',
  },
  areaServed: 'Nigeria',
}

const website = {
  '@type': 'WebSite',
  '@id': `${siteUrl}/#website`,
  name: siteName,
  url: `${siteUrl}/`,
  inLanguage: 'en',
  publisher: { '@id': `${siteUrl}/#organization` },
}

function recording(song) {
  return {
    '@type': 'MusicRecording',
    name: song.language ? `${song.title} (${song.language})` : song.title,
    byArtist: { '@type': 'Person', name: song.singer },
    ...(song.language ? { inLanguage: languageCodes[song.language] } : {}),
    ...(song.length ? { duration: isoDuration(song.length) } : {}),
    image: `${siteUrl}${song.flyer}`,
    url: song.hasPage === false ? `${siteUrl}/download/${song.key}` : `${siteUrl}/${song.key}`,
    publisher: { '@id': `${siteUrl}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '1.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/download/${song.key}`,
    },
  }
}

const graph = (...items) => ({ '@context': 'https://schema.org', '@graph': items })

// Every address the site has, with its details. Order = order in the sitemap.
export function seoPages() {
  const pages = [
    {
      path: '/',
      title: `${orgName} | ${siteName}`,
      description:
        'Listen to The Gospel, a powerful spoken-word message on how to be saved, narrated in Yoruba, Igbo, Hausa and English. Download the MP3 for $1 and help spread the Gospel on radio across Nigeria.',
      image: '/images/og/home.jpg',
      jsonLd: graph(organization, website, ...languageSongs.map(recording)),
    },
    {
      path: '/gallery',
      title: `Meet the Ministers | ${siteName}`,
      description:
        'Meet the ministers who narrate The Gospel in Yoruba, Igbo, Hausa and English: Janet Olaitan, Susan Collins, Isaac O. Samson and Evangelist Jones.',
      image: '/images/og/home.jpg',
    },
    {
      path: '/contact',
      title: `Contact & Prayer Requests | ${siteName}`,
      description: `Send a prayer request or get in touch with ${orgName}. Email ${contact.email} or write to P.O. Box 213, Fairburn, GA 30213.`,
      image: '/images/og/home.jpg',
    },
    {
      path: '/written-word-translations',
      title: `The Gospel – The Written Word in 127 Languages | ${siteName}`,
      description:
        'Read the words of The Gospel and translate them into 127 languages, including Yoruba, Igbo and Hausa.',
      image: '/images/og/home.jpg',
    },
  ]

  for (const song of languageSongs) {
    pages.push({
      path: `/${song.key}`,
      title: `The Gospel in ${song.language} – Narrated by ${song.singer} | ${siteName}`,
      description: `Listen to “${song.title}”, the spoken-word Gospel message in ${song.language}, narrated by ${song.singer}. Hear a free preview and download the full MP3 for $1.`,
      image: `/images/og/${song.key}.jpg`,
      jsonLd: graph(organization, recording(song)),
    })
  }

  for (const song of songs.filter((s) => s.paypalButton)) {
    const name = song.language ? `${song.title} (${song.language})` : song.title
    pages.push({
      path: `/download/${song.key}`,
      title: `Download ${name} MP3 – $1 | ${siteName}`,
      description: `Download the full MP3 of “${name}”, narrated by ${song.singer}, for a one-time $1 payment through PayPal.`,
      image: `/images/og/${song.key}.jpg`,
      // Checkout pages: fine to follow, but keep them out of search results
      robots: 'noindex, follow',
      sitemap: false,
    })
    pages.push({
      path: `/dlx1045-verified-download/${song.key}`,
      title: `Thank you – your download | ${siteName}`,
      description: 'Thank you for your support.',
      image: `/images/og/${song.key}.jpg`,
      robots: 'noindex, nofollow',
      sitemap: false,
    })
  }

  return pages.map((p) => ({ robots: 'index, follow', sitemap: true, ...p }))
}

export const notFoundPage = {
  path: '/404',
  title: `Page not found | ${siteName}`,
  description: 'This page could not be found.',
  image: '/images/og/home.jpg',
  robots: 'noindex, follow',
  sitemap: false,
}

const byPath = new Map(seoPages().map((p) => [p.path, p]))
export function seoForPath(pathname) {
  const clean = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/'
  return byPath.get(clean) || notFoundPage
}

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

// The <head> tags for one page, as HTML. Each tag carries data-seo so the browser can swap them on navigation.
export function headTags(page) {
  const url = `${siteUrl}${page.path === '/404' ? '/' : page.path}`
  const image = `${siteUrl}${page.image}`
  const tags = [
    `<meta name="description" content="${escapeAttr(page.description)}" data-seo>`,
    `<meta name="robots" content="${page.robots}" data-seo>`,
    page.robots.startsWith('index') ? `<link rel="canonical" href="${url}" data-seo>` : '',
    `<meta property="og:type" content="website" data-seo>`,
    `<meta property="og:site_name" content="${escapeAttr(siteName)}" data-seo>`,
    `<meta property="og:locale" content="en_NG" data-seo>`,
    `<meta property="og:title" content="${escapeAttr(page.title)}" data-seo>`,
    `<meta property="og:description" content="${escapeAttr(page.description)}" data-seo>`,
    `<meta property="og:url" content="${url}" data-seo>`,
    `<meta property="og:image" content="${image}" data-seo>`,
    `<meta property="og:image:width" content="1200" data-seo>`,
    `<meta property="og:image:height" content="630" data-seo>`,
    `<meta name="twitter:card" content="summary_large_image" data-seo>`,
    `<meta name="twitter:title" content="${escapeAttr(page.title)}" data-seo>`,
    `<meta name="twitter:description" content="${escapeAttr(page.description)}" data-seo>`,
    `<meta name="twitter:image" content="${image}" data-seo>`,
    page.jsonLd
      ? `<script type="application/ld+json" data-seo>${JSON.stringify(page.jsonLd).replace(/</g, '\\u003c')}</script>`
      : '',
  ]
  return tags.filter(Boolean).join('\n    ')
}
