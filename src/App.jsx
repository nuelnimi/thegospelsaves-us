import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import WrittenWord from './pages/WrittenWord.jsx'
import Gallery from './pages/Gallery.jsx'
import Contact from './pages/Contact.jsx'
import LanguagePage from './pages/LanguagePage.jsx'
import DownloadPage from './pages/DownloadPage.jsx'
import VerifiedDownload from './pages/VerifiedDownload.jsx'
import { songs, languageSongs } from './data/site.js'
import NotFound from './pages/NotFound.jsx'

// Every page of the site is listed here. New page = new <Route>.
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        {/* /yoruba, /hausa, /igbo, /english */}
        {languageSongs.map((song) => (
          <Route key={song.key} path={`/${song.key}`} element={<LanguagePage song={song} />} />
        ))}
        {/* $1 MP3: pay page, and the page PayPal returns buyers to (that address is set inside PayPal) */}
        {songs.filter((song) => song.paypalButton).map((song) => (
          <Route key={`pay-${song.key}`} path={`/download/${song.key}`} element={<DownloadPage song={song} />} />
        ))}
        {songs.filter((song) => song.paypalButton).map((song) => (
          <Route key={`got-${song.key}`} path={`/dlx1045-verified-download/${song.key}`} element={<VerifiedDownload song={song} />} />
        ))}
        <Route path="/written-word-translations" element={<WrittenWord />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
