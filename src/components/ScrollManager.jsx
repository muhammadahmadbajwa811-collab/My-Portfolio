import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/** Scroll to top on route change, or to a home section when requested. */
export default function ScrollManager() {
  const { pathname, state, key } = useLocation()

  useEffect(() => {
    const targetId = state?.scrollTo
    if (pathname === '/' && targetId) {
      const timer = window.setTimeout(() => {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
      return () => window.clearTimeout(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, state, key])

  return null
}
