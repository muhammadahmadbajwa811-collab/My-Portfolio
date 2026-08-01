import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Section from './ui/Section'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <Section id="contact" className="pb-16">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="glass relative overflow-hidden rounded-[1.5rem] px-4 py-12 text-center sm:rounded-[2rem] sm:px-10 sm:py-16 md:px-14 md:py-20"
      >
        <div className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[640px] -translate-x-1/2 rounded-full bg-violet-600/12 blur-[110px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-64 w-96 rounded-full bg-sky-500/8 blur-[110px]" />
        <div className="pointer-events-none absolute inset-0 nebula-veil opacity-80" />

        <div className="relative">
          <span className="font-mono text-[11px] tracking-[0.24em] text-sky-300 uppercase">
            Transmission open
          </span>

          <h2 className="mx-auto mt-5 max-w-3xl text-[1.85rem] leading-[1.12] font-extrabold tracking-tight sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
            <span className="shimmer-text">Have a project</span>
            <br />
            <span className="text-white">or an opportunity?</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-slate-400 sm:mt-6 sm:text-base md:text-lg">
            I&rsquo;m always open to internships, collaborations on full stack or security-focused
            builds, and conversations with people who love shipping software. Reach me on LinkedIn
            or drop me an email.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-500 p-[1.5px] shadow-[0_0_45px_-10px_rgba(168,85,247,1)]"
            >
              <span className="flex items-center gap-2 rounded-full bg-black px-5 py-3 text-sm font-semibold text-white transition group-hover:bg-transparent group-hover:text-slate-950 sm:gap-2.5 sm:px-8 sm:py-4">
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                  <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
                </svg>
                Connect on LinkedIn
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="glass flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-fuchsia-400/40 hover:text-white sm:px-8 sm:py-4"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2zm0 4.24-8 5-8-5V6.4l8 5 8-5v1.84z" />
              </svg>
              Email me
            </a>

            <Link
              to="/projects"
              className="glass rounded-full px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-fuchsia-400/40 hover:text-white sm:px-8 sm:py-4"
            >
              Review my projects
            </Link>
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block max-w-full break-all font-mono text-xs text-slate-400 transition hover:text-fuchsia-300 sm:text-sm"
          >
            {profile.email}
          </a>

          <p className="mt-4 font-mono text-[11px] tracking-[0.2em] text-slate-500 uppercase">
            {profile.location}
          </p>
        </div>
      </motion.div>
    </Section>
  )
}
