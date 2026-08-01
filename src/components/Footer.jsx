import NavLinkItem from './NavLinkItem'
import { navLinks, profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/8">
      <div className="site-shell flex flex-col gap-6 py-8 sm:py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm font-semibold text-white">{profile.name}</p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.16em] text-slate-500 uppercase">
            {profile.headline}
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-1.5 inline-block font-mono text-[12px] text-slate-500 transition hover:text-fuchsia-300"
          >
            {profile.email}
          </a>
        </div>

        <nav className="flex flex-wrap gap-x-6 gap-y-2">
          {navLinks.map((link) => (
            <NavLinkItem
              key={link.id}
              link={link}
              className="text-[13px] text-slate-500 transition hover:text-fuchsia-300"
            >
              {link.label}
            </NavLinkItem>
          ))}
        </nav>

        <p className="font-mono text-[11px] text-slate-600">
          &copy; {new Date().getFullYear()} {'\u2014'} All rights reserved.
        </p>
      </div>
    </footer>
  )
}
