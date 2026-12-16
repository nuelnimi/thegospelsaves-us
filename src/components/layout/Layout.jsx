import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import Seo from '../../seo/Seo.jsx'

// Wraps every page with the same header and footer.
export default function Layout() {
  const { pathname, hash, key } = useLocation()
  // Links like /#mission scroll to that section; any other new page starts at the top
  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      return
    }
    const target = () => document.getElementById(decodeURIComponent(hash.slice(1)))
    // Glide there now, then correct once pictures above it have loaded and pushed it down
    const frame = requestAnimationFrame(() => target()?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    const timers = [900, 1800].map((ms) => setTimeout(() => {
      const el = target()
      if (el && Math.abs(el.getBoundingClientRect().top) > 4) el.scrollIntoView({ behavior: 'instant', block: 'start' })
    }, ms))
    return () => { cancelAnimationFrame(frame); timers.forEach(clearTimeout) }
  }, [pathname, hash, key])

  return (
    <>
      <Seo />
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
