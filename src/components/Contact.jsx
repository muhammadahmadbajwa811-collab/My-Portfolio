import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Section from './ui/Section'
import { profile } from '../data/profile'

export default function Contact() {
  return (
    <Section id="contact" className="pb-16">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="contact-panel relative overflow-hidden rounded-2xl px-4 py-12 text-center sm:px-10 sm:py-16 md:px-14 md:py-20"
      >
        <div className="relative">
          <span className="eyebrow eyebrow-light mx-auto">
            <span className="eyebrow-dot" />
            Let&rsquo;s talk
          </span>

          <h2 className="heading-xl mx-auto mt-5 max-w-3xl text-[2.1rem] !text-white sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
            Have a project
            <br />
            or an opportunity?
          </h2>
          <span className="gold-rule mx-auto" aria-hidden />

          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:mt-6 sm:text-lg md:text-xl">
            I&rsquo;m always open to internships, collaborations on full stack or security-focused
            builds, and conversations with people who love shipping software. Reach me on LinkedIn,
            GitHub, or drop me an email.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-10">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[var(--color-gold)] px-5 py-3.5 text-sm font-semibold text-[var(--color-navy)] transition hover:bg-[var(--color-gold-deep)]"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z" />
              </svg>
              Connect on LinkedIn
              <span aria-hidden>&rarr;</span>
            </a>

            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost-light"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              View GitHub
              <span aria-hidden>&rarr;</span>
            </a>

            <a href={`mailto:${profile.email}`} className="btn-ghost-light">
              Email me
            </a>

            <Link to="/projects" className="btn-ghost-light">
              Review my projects
            </Link>
          </div>

          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block max-w-full break-all font-mono text-xs text-white/85 underline-offset-4 hover:underline sm:text-sm"
          >
            {profile.email}
          </a>

          <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-white/55 uppercase">
            {profile.location}
          </p>
        </div>
      </motion.div>
    </Section>
  )
}
