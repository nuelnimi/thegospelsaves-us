import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { seoForPath, headTags } from './pages.js'

// Keeps the page title and the search / sharing tags in <head> in step with the page being shown.
// (Each page's HTML file already arrives with the right tags; this updates them when moving
// between pages inside the site.)
export default function Seo() {
  const { pathname } = useLocation()
  useEffect(() => {
    const page = seoForPath(pathname)
    document.title = page.title
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    const tpl = document.createElement('template')
    tpl.innerHTML = headTags(page)
    document.head.append(...tpl.content.children)
  }, [pathname])
  return null
}
