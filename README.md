# The Gospel Saves Us Nigeria: website

A hand-coded rebuild of the original WordPress site at thegospelsavesus-nigeria.org,
matching its design exactly. Built with **Vite + React**. A few small **PHP** files
handle PayPal, because IONOS hosting runs PHP (not Node).

## Folder structure

```
the-gospel-save-us-nigeria/
├── src/                          The website's code
│   ├── main.jsx                  Starts the app
│   ├── App.jsx                   List of all pages and their URLs
│   ├── pages/                    One file per page (Home.jsx, WrittenWord.jsx ...)
│   ├── components/
│   │   ├── layout/               Header (nav bar), Footer, Layout (wraps every page)
│   │   ├── translate/            Language switchers (Google Translate)
│   │   └── ui/                   Reusable pieces (buttons, PayPal button ...)
│   ├── data/site.js              Menu, contact details, social links: edit here
│   └── styles/
│       ├── variables.css         Exact colours, fonts and sizes: edit here
│       └── global.css            Base styles for every page
├── public/                       Copied as-is into the build
│   ├── images/                   Logo and photos
│   ├── .htaccess                 IONOS server settings (HTTPS, page URLs, caching)
│   └── api/                      PHP: Gospel translations, contact form (later: PayPal, downloads)
├── server-private/               Private files (on IONOS: inside the site folder, locked by its own .htaccess)
│   ├── songs/                    Paid song files (not reachable from a browser)
│   └── config.php                Hypa key, contact form email, PayPal keys (you create this; never share it)
├── docs/reference-screenshots/   Screenshots of the old WordPress site
└── index.html                    The single HTML page React runs inside
```

## Work on it locally

```
npm install      # first time only
npm run dev      # opens a live preview at http://localhost:5173
```

## Put it live on IONOS

Live since 16 Dec 2026. How it is set up:

- Hosting contract **Web Hosting Ultimate (107509784)**. The domain points at the webspace folder
  `/thegospelsavesus-nigeria` (IONOS would not accept a subfolder).
- The SFTP user (IONOS → Hosting → SFTP & SSH, port 22) can only reach that folder.
  The password is NOT stored here (Hosting -> SFTP -> change it there if needed).
- On the server:

```
/thegospelsavesus-nigeria/        <- the domain's folder = contents of dist/
├── .htaccess, index.html, assets/, api/, audio/, images/, robots.txt
└── server-private/               <- config.php, song-files.php, songs/, cache/
    └── .htaccess                 <- "deny all": keeps songs and keys out of reach of browsers
```

To update the site:

1. `npm run build`
2. Connect with SFTP (Terminal: `sftp <your-sftp-user>@<your-ionos-sftp-host>`, or Cyberduck / FileZilla).
3. Upload the **contents** of `dist/` into the top folder (include the hidden `.htaccess`).
   Don't delete `server-private/` on the server: it holds the songs, config.php and the translation cache.
4. A new paid song: upload it to `server-private/songs/` and add it to `server-private/song-files.php`.

`config.php` (copy of `config.example.php`) holds the Hypa key, `CONTACT_TO` and `CONTACT_FROM`.
`public/.htaccess` needs `RewriteBase /` on IONOS, or every page except the home page gives a 500 error.

## SEO, sharing previews and the tab icon

- Every page's title, description, sharing picture and Google "structured data" live in `src/seo/pages.js`.
  New page = add it there too (the build fails loudly if the HTML template loses its `<!--seo-->` marker).
- `npm run build` runs `scripts/seo-build.mjs` after Vite: it writes one HTML file per page
  (`dist/yoruba.html`, `dist/download/yoruba.html` ...) with those tags already inside, plus `dist/404.html`,
  `dist/sitemap.xml`, and the sitemap line in `robots.txt`. `.htaccess` serves `/yoruba` from `yoruba.html`
  and gives a real 404 for unknown addresses.
- Pay pages and thank-you pages are marked "noindex" (kept out of Google). Sitemap: /sitemap.xml.
- Sharing pictures (1200x630): `public/images/og/`.
- Tab icon: the cross-over-open-Bible emblem from the Yoruba card, redrawn as `public/favicon.svg`
  (also `favicon.ico`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `site.webmanifest`).
- After going live: add the site in Google Search Console and submit the sitemap.

## PayPal ($1 MP3 downloads)

The Nigeria PayPal account's own payment links are used (set in `src/data/site.js` -> `songs`, `paypalButton`):

| Song | PayPal link | After paying, PayPal sends the buyer to |
|---|---|---|
| Yoruba | ncp/payment/Z6W2K8ALDQWLJ | /dlx1045-verified-download/yoruba |
| Hausa | ncp/payment/X7EKH7TQLK88W | /dlx1045-verified-download/hausa |
| Igbo | ncp/payment/7DM3JMMKTCNP2 | /dlx1045-verified-download/igbo |
| English | ncp/payment/T6292KX7NHLPQ | /dlx1045-verified-download/english |
| Love Sweet Love | ncp/payment/4J89BMCBEYPN8 | /dlx1045-verified-download/love |

Those return addresses are fixed inside PayPal, so the `/dlx1045-verified-download/...` pages must keep
those exact addresses. The flow: language page -> "Download Now" -> `/download/<song>` (PayPal's buttons)
-> pay -> PayPal returns the buyer to the thank-you page -> it asks `api/download-link.php` for a private
link (2 hours, 5 downloads) -> `api/download.php` sends the file from `server-private/songs/`.

Limit: PayPal tells the website nothing about the payment, so the thank-you page cannot check that the
visitor paid; it is protected only by its unlisted address and a limit of 10 links a day per visitor.
With access to the PayPal account, a real check can be added (PayPal API credentials or a webhook).

Song players on the site play 45-second previews (`public/audio/preview-*.mp3`). The full songs are only in
`server-private/songs/` and only reachable through the paid download link. To make a preview for a new song:
`ffmpeg -i server-private/songs/SONG.mp3 -t 45 -af "afade=t=out:st=41:d=4" -map_metadata -1 -b:a 128k public/audio/preview-SONG.mp3`
