/*
  All the site's text details in one place: menu, contact info, social links.
  Update them here and every page picks up the change.
  The words themselves (menu labels etc.) are in src/content/en.js.
*/

export const ministryName = 'God Will Provide Outreach Ministry'

// `key` points to the label in src/content/en.js -> nav
// Links with # go to a section of the home page (Mission -> Support Our Mission, Donate -> Love Gift)
// Gallery is its own page with the ministers' cards
export const navLinks = [
  { key: 'home', to: '/' },
  { key: 'mission', to: '/#mission' },
  { key: 'donate', to: '/#donate' },
  { key: 'gallery', to: '/gallery' },
  { key: 'contact', to: '/contact' },
  { key: 'writtenWord', to: '/written-word-translations' },
]

// Footer "Quick Links" column
export const quickLinks = navLinks.slice(0, 4)

export const contact = {
  email: 'thegospelsavesus100@gmail.com',
  phone: '(404) 709-9620',
  phoneHref: 'tel:+14047099620',
  mailingAddress: ['God Will Provide', 'P.O. Box 213,', 'Fairburn, GA 30213'],
}

// TODO: replace '#' with the real profile links
export const socials = [
  { name: 'Facebook', icon: 'facebook', href: '#' },
  { name: 'X', icon: 'x', href: '#' },
  { name: 'Instagram', icon: 'instagram', href: '#' },
  { name: 'YouTube', icon: 'youtube', href: '#' },
]

export const developers = 'Emmanuel Oladele and Adeola Ilavbare'

// The two cards under the home hero. Text is in src/content/en.js -> home.cards.
// image: a file in public/images (null shows a coloured placeholder)
// download: where "Download Now" goes (the $1 pay page for that song)
export const homeCards = [
  // audio: what the card's play button plays (files in public/audio). Love Sweet Love: file still needed.
  { key: 'gospel', image: '/images/cards/the-gospel.jpg', placeholderColor: '#26392e', audio: '/audio/preview-the-gospel-english.mp3', download: '/download/english' },
  { key: 'loveSweetLove', image: '/images/cards/love-sweet-love.jpg', placeholderColor: '#4b2a8a', audio: '/audio/preview-love-sweet-love.mp3', download: '/download/love' },
]

// One entry per Gospel recording. Each has its own page (/yoruba, /hausa, /igbo, /english)
// and the first three also have a section on the home page.
// flyer:      an image in public/images (null shows a placeholder)
// audio:      the mp3 the players use, in public/audio
// minister:   key of the narrator in `ministers` below (photo) and in en.js -> home.ministers.people (bio)
// jango:      the recording on Jango;  amazon: the recording on Amazon Music
// heroImages: background photos at the top of its page (they fade from one to the next)
// paypalButton: the Nigeria PayPal $1 payment link for the MP3 (paypal.com/ncp/payment/<id>).
//   After paying, PayPal sends the buyer to /dlx1045-verified-download/<key> (set inside PayPal).
// Titles and singers are as printed on each flyer.
export const songs = [
  {
    key: 'yoruba', length: '5:45', paypalButton: 'Z6W2K8ALDQWLJ', language: 'Yoruba', title: 'The Gospel V3', singer: 'Janet Olaitan', minister: 'janet', onHome: true,
    flyer: '/images/flyers/yoruba.jpg', audio: '/audio/preview-the-gospel-v3-yoruba.mp3',
    jango: 'https://www.jango.com/music/Pure+Gold+Gospel+Singers/The+Gospel+V3+Yoruba',
    amazon: 'https://www.amazon.com/dp/B0FGKSSD4N',
    heroImages: ['/images/languages/crowd-colourful.jpg', '/images/languages/nigerian-celebration.jpg', '/images/languages/yoruba-gathering.jpg'],
  },
  {
    key: 'hausa', length: '5:45', paypalButton: 'X7EKH7TQLK88W', language: 'Hausa', title: 'The Gospel V5', singer: 'Isaac O. Samson', minister: 'isaac', onHome: true,
    flyer: '/images/flyers/hausa.jpg', audio: '/audio/preview-the-gospel-v5-hausa.mp3',
    jango: 'https://www.jango.com/music/Pure+Gold+Gospel+Singers/The+Gospel+V5+Hausa',
    amazon: 'https://www.amazon.com/dp/B0FM6KQ57L',
    heroImages: ['/images/languages/nigerian-celebration.jpg', '/images/languages/hausa-durbar.jpg', '/images/languages/worship-hands.jpg'],
  },
  {
    key: 'igbo', length: '5:45', paypalButton: '7DM3JMMKTCNP2', language: 'Igbo', title: 'The Gospel V4', singer: 'Susan Collins', minister: 'susan', onHome: true,
    flyer: '/images/flyers/igbo.jpg', audio: '/audio/preview-the-gospel-v4-igbo.mp3',
    jango: 'https://www.jango.com/music/Pure+Gold+Gospel+Singers/The+Gospel+V4+IGBO',
    amazon: 'https://www.amazon.com/dp/B0FM6941TH',
    heroImages: ['/images/languages/nigerian-celebration.jpg', '/images/languages/igbo-gathering.jpg', '/images/languages/african-worship.jpg'],
  },
  {
    key: 'english', length: '4:57', paypalButton: 'T6292KX7NHLPQ', language: 'English', title: 'The Gospel', singer: 'Evangelist Jones', minister: 'jones', onHome: false,
    flyer: '/images/cards/the-gospel.jpg', audio: '/audio/preview-the-gospel-english.mp3',
    jango: 'https://www.jango.com/music/Pure+Gold+Gospel+Singers/The+Gospel',
    amazon: 'https://www.amazon.com/dp/B01CQOTB48',
    heroImages: ['/images/languages/bible-reading.jpg', '/images/languages/open-bible.jpg', '/images/languages/worship-hands.jpg', '/images/languages/nigerian-celebration.jpg'],
  },
  {
    // No page of its own: sold from the Love Sweet Love card on the home page
    key: 'love', paypalButton: '4J89BMCBEYPN8', language: null, title: 'Love Sweet Love Is In The Atmosphere (Alternate Mix)',
    singer: 'Elizabeth Olaitan', onHome: false, hasPage: false,
    flyer: '/images/cards/love-sweet-love.jpg', audio: '/audio/preview-love-sweet-love.mp3',
  },
]

// Songs that have their own page (/yoruba, /hausa, /igbo, /english)
export const languageSongs = songs.filter((song) => song.hasPage !== false)

// PayPal (Nigeria account). Both values are public by design; the secret key never goes in this file.
export const paypal = {
  clientId: 'BAA7IE9_MQTzBKNvjsfh0XUS98-bA8meNMpi1_Qd45MM5OcfbX53rIQkidqssB9NwJ_HQK5-RGLR-gW3_w',
  merchantId: 'A867HRBBMJEL6',
  paymentLink: (id) => `https://www.paypal.com/ncp/payment/${id}`,
}

// Links to the Gospel music shop
export const gospelShopUrl = 'https://justwanttoencourageyou.org'

// Red section on the home page linking to the group's page on Jango
// Picture: a screenshot of the top of the group's Jango page
export const jango = {
  groupName: 'Pure Gold Gospel Singers',
  url: 'https://www.jango.com/music/Pure+Gold+Gospel+Singers',
  image: '/images/jango.jpg',
}

// "Examples of Listeners Hearing The Gospel": plays reported by Jango.
// user: the listener's Jango name (null = "A Guest User"). Station and place are shown as they are.
export const listenerPlays = [
  { user: null, song: 'The Gospel', station: 'Elevation Español', place: 'GA, USA' },
  { user: null, song: 'The Gospel', station: 'Elevation Español', place: 'Honduras' },
  { user: 'suddenlyTMT1', song: 'The Gospel V4/IGBO', station: 'Mercy Chinwo', place: 'Cambodia' },
  { user: null, song: 'The Gospel', station: 'Gateway Worship Español', place: 'Argentina' },
  { user: null, song: 'The Gospel', station: 'Lakewood Music Español', place: 'Argentina' },
  { user: null, song: 'The Gospel', station: 'Lakewood Music Español', place: 'Mexico' },
  { user: null, song: 'The Gospel', station: 'Mercy Chinwo', place: 'South Africa' },
  { user: null, song: 'The Gospel', station: 'Hillsong en Español', place: 'Argentina' },
  { user: null, song: 'The Gospel', station: 'House Gospel Choir', place: 'MD, USA' },
  { user: 'roylook', song: 'The Gospel V2/Spanish', station: 'House Gospel Choir', place: 'NY, USA' },
  { user: null, song: 'The Gospel', station: 'Elevation Español', place: 'Peru' },
  { user: null, song: 'The Gospel', station: 'Gateway Worship Español', place: 'Venezuela' },
]

// "Cost For Airplays" table on the home page: it is a picture.
export const airplayCosts = {
  image: '/images/airplay-costs.png',
  // Read aloud to blind visitors and shown if the picture can't load
  description:
    'Airplay packages. Free: $0, 0 monthly plays. Intro: $12, 200 monthly plays. Gold: $33, 600 monthly plays and 100 bonus plays. ' +
    'Platinum: $100, 1,800 monthly plays and 300 bonus plays. Multi-Platinum: $250, 5,000 monthly plays and 500 bonus plays.',
}

// "Radio Airplay Chart" cards on the home page. The short label under each price is in src/content/en.js.
// payLink: where "Click" goes (the PayPal donation for that amount, to be connected)
// payLink: the Nigeria PayPal donate button for that amount (opens in a new tab)
export const airplayTiers = [
  { key: 'intro', name: 'Intro', price: 12, icon: 'music', color: '#dd524c', payLink: 'https://www.paypal.com/donate/?hosted_button_id=MFRP4AGXHZV6L' },
  { key: 'gold', name: 'Gold', price: 33, icon: 'pause', color: '#e9a23b', payLink: 'https://www.paypal.com/donate/?hosted_button_id=H5B97NZ6GG5SY' },
  { key: 'platinum', name: 'Platinum', price: 100, icon: 'cross', color: '#3982c2', payLink: 'https://www.paypal.com/donate/?hosted_button_id=N73R7UPU57UJS' },
  { key: 'multiPlatinum', name: 'Multi-Platinum', price: 250, icon: 'star', color: '#4d5562', payLink: 'https://www.paypal.com/donate/?hosted_button_id=RJ4QKDYDJJUAJ' },
]

// "Love Gift For Outreach Ministry" donation box on the home page
export const loveGift = {
  amounts: [100, 200, 300, 400, 500],
  currency: 'USD',
  // PayPal donation page with the chosen amount filled in (the PayPal account given by the ministry)
  paypalUrl: (amount) =>
    'https://www.paypal.com/donate?' +
    new URLSearchParams({
      business: 'praying0101@gmail.com',
      currency_code: 'USD',
      amount: Number(amount).toFixed(2),
      item_name: 'Donation',
    }),
}

// "Meet the Ministers" cards on the home page, in this order. Role, place, bio and track name are in
// src/content/en.js -> home.ministers.people (so they can be translated).
// photo: a picture in public/images/ministers (null shows a placeholder)
// photoPosition: which part of the photo stays in view when it is cropped to the card's shape
export const ministers = [
  { key: 'janet', name: 'Janet Olufunke Olaitan', since: 2008, trackLength: '3:45', photo: '/images/ministers/janet-olaitan.jpg', photoPosition: 'center 30%' },
  { key: 'susan', name: 'Susan Chinyere Collins', since: 2010, trackLength: '4:12', photo: '/images/ministers/susan-collins.jpg', photoPosition: 'center 22%' },
  { key: 'isaac', name: 'Isaac Olamide Samson', since: 2012, trackLength: '3:58', photo: '/images/ministers/isaac-samson.jpg', photoPosition: 'center 25%' },
  { key: 'jones', name: 'Evangelist Jones', since: 1995, trackLength: '4:33', photo: '/images/ministers/evangelist-jones.jpg', photoPosition: 'center 35%' },
]
