import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { navLinks, profile } from '../data/profile'

export default function Navbar() {
  const [active, setActive] = useState('home')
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
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: [0.05, 0.3, 0.6] }
    )

    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed top-0 left-0 z-[70] h-[3px] w-full origin-left bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-400"
      />

      <header
        className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-6'
        }`}
      >
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#home"
            className="group relative flex items-center gap-3"
            onClick={() => setOpen(false)}
          >
            <span className="relative grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-gradient-to-br from-violet-500/25 to-fuchsia-600/25 font-mono text-sm font-bold tracking-tight text-white backdrop-blur-md">
              {profile.initials}
              <span className="absolute inset-0 rounded-xl ring-1 ring-fuchsia-400/0 transition group-hover:ring-fuchsia-400/60" />
            </span>
            <span className="hidden text-sm leading-tight whitespace-nowrap md:block">
              <span className="block font-semibold">{profile.name}</span>
              <span className="block font-mono text-[10px] tracking-[0.18em] text-slate-500 uppercase">
                Portfolio
              </span>
            </span>
          </a>

          <div
            className={`hidden items-center gap-1 rounded-full px-2 py-2 transition-all duration-500 lg:flex ${
              scrolled ? 'glass shadow-2xl shadow-black/40' : 'border border-transparent'
            }`}
          >
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors ${
                  active === link.id ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/25 to-fuchsia-500/25 ring-1 ring-white/15"
                  />
                )}
                <span className="relative">{link.label}</span>
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400 px-5 py-2.5 text-[13px] font-semibold text-slate-950 shadow-[0_0_28px_-6px_rgba(192,132,252,0.9)] transition hover:brightness-115 sm:block"
            >
              Connect
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              className="glass grid h-11 w-11 place-items-center rounded-xl lg:hidden"
            >
              <span className="relative block h-3.5 w-5">
                <span
                  className={`absolute left-0 block h-0.5 w-5 rounded bg-white transition-all duration-300 ${
                    open ? 'top-1.5 rotate-45' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute top-3 left-0 block h-0.5 w-5 rounded bg-white transition-all duration-300 ${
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
              <div className="glass grid gap-1 rounded-2xl p-3">
                {navLinks.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setOpen(false)}
                    className={`rounded-xl px-4 py-3 text-sm font-medium transition ${
                      active === link.id
                        ? 'bg-white/10 text-white'
                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 rounded-xl bg-gradient-to-r from-violet-400 to-fuchsia-400 px-4 py-3 text-center text-sm font-semibold text-slate-950"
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
