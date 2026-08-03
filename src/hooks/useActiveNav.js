import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { navLinks } from '../data/profile'

export function linkIsActive(link, pathname, sectionId) {
  if (link.type === 'route') {
    return pathname === link.to || pathname.startsWith(`${link.to}/`)
  }
  if (link.id === 'home') return pathname === '/' && (sectionId === 'home' || !sectionId)
  return pathname === '/' && sectionId === link.id
}

export default function useActiveNav() {
  const { pathname } = useLocation()
  const [sectionId, setSectionId] = useState('home')

  useEffect(() => {
    if (pathname !== '/') {
      setSectionId('')
      return
    }

    const sectionLinks = navLinks.filter((link) => link.type === 'section')
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setSectionId(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0.05, 0.3, 0.6] }
    )

    sectionLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [pathname])

  return {
    pathname,
    sectionId,
    isActive: (link) => linkIsActive(link, pathname, sectionId),
  }
}
