import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { navLinks, profile } from '../data/profile'
import NavLinkItem from './NavLinkItem'

function linkIsActive(link, pathname, sectionId) {
  if (link.type === 'route') return pathname === link.to
  if (link.id === 'home') return pathname === '/' && (sectionId === 'home' || !sectionId)
  return pathname === '/' && sectionId === link.id
}

export default function Navbar() {
  const { pathname } = useLocation()
  const [sectionId, setSectionId] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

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

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 z-[70] h-[2px] w-full origin-left bg-[var(--color-royal)]"
      />

      <header
        className={`site-header fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled ? 'site-header--scrolled py-3' : 'py-4 sm:py-6'
        }`}
      >
        <nav className="site-shell flex items-center justify-between gap-3">
          <Link
            to="/"
            className="group relative flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="relative grid h-11 w-11 place-items-center rounded-lg bg-[var(--color-royal)] font-mono text-sm font-semibold tracking-tight text-white">
              {profile.initials}
            </span>
            <span className="hidden min-w-0 text-sm leading-tight sm:block">
              <span className="heading-sm block truncate text-sm max-[380px]:max-w-[9rem] sm:max-w-[12rem] sm:text-[15px] md:max-w-none md:whitespace-nowrap">
                {profile.name}
              </span>
              <span className="block font-mono text-[10px] tracking-[0.18em] text-[var(--color-muted)] uppercase">
                Portfolio
              </span>
            </span>
          </Link>

          <div
            className={`hidden items-center gap-1 rounded-xl px-2 py-2 transition-all duration-500 lg:flex ${
              scrolled ? 'glass-nav' : 'border border-transparent'
            }`}
          >
            {navLinks.map((link) => {
              const active = linkIsActive(link, pathname, sectionId)
              return (
                <NavLinkItem
                  key={link.id}
                  link={link}
                  className={`nav-link rounded-none px-3.5 py-2 text-[13px] font-medium xl:px-4 ${
                    active ? 'is-active' : ''
                  }`}
                >
                  {link.label}
                </NavLinkItem>
              )
            })}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
            >
              Connect
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="glass grid h-11 w-11 place-items-center rounded-lg lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 block h-0.5 w-5 rounded bg-[var(--color-ink)] transition-all duration-300 ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute top-3 left-0 block h-0.5 w-5 rounded bg-[var(--color-ink)] transition-all duration-300 ${
                    open ? '-translate-y-1.5 -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.28 }}
              className="mx-5 mt-3 lg:hidden"
            >
              <div className="glass grid gap-1 rounded-xl p-3">
                {navLinks.map((link) => {
                  const active = linkIsActive(link, pathname, sectionId)
                  return (
                    <NavLinkItem
                      key={link.id}
                      link={link}
                      onClick={() => setOpen(false)}
                      className={`rounded-lg px-4 py-3 text-sm font-medium transition ${
                        active
                          ? 'bg-[var(--color-navy)]/10 text-[var(--color-navy)]'
                          : 'text-[var(--color-muted)] hover:bg-white hover:text-[var(--color-navy)]'
                      }`}
                    >
                      {link.label}
                    </NavLinkItem>
                  )
                })}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary mt-1 justify-center"
                >
                  Connect on LinkedIn
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  )
}
