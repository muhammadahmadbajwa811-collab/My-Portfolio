import NavLinkItem from './NavLinkItem'
import useActiveNav from '../hooks/useActiveNav'
import { navLinks, profile } from '../data/profile'

export default function Footer() {
  const { isActive } = useActiveNav()

  return (
    <footer className="site-footer relative z-10">
      <div className="site-shell flex flex-col gap-8 py-8 sm:py-10 md:flex-row md:items-start md:justify-between md:gap-10">
        <div>
          <p className="heading-sm text-base !text-white">
            {profile.name}
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-white/55 uppercase">
            {profile.headline}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-1.5 inline-block font-mono text-[12px] text-white/70 transition underline-offset-4 hover:text-white hover:underline"
          >
            {profile.email}
          </a>
        </div>

        <div>
          <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-gold)] uppercase">
            My Profiles
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[13px] text-white/70 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden>
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-[13px] text-white/70 transition hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current" aria-hidden>
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2 md:max-w-xs md:justify-end">
          {navLinks.map((link) => {
            const active = isActive(link)
            return (
              <NavLinkItem
                key={link.id}
                link={link}
                className={`text-[13px] transition ${
                  active
                    ? 'font-semibold text-[var(--color-gold)]'
                    : 'text-white/70 hover:text-white'
                }`}
              >
                {link.label}
              </NavLinkItem>
            )
          })}
        </nav>

        <p className="font-mono text-[11px] text-white/45 md:basis-full md:text-center lg:basis-auto lg:text-left">
          &copy; {new Date().getFullYear()} {'\u2014'} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
