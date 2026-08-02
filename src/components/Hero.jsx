import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { profile, skillCloud } from '../data/profile'
import portrait from '../assets/ahmad.png'

function Typewriter({ words }) {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const word = words[index % words.length]
    const done = !deleting && text === word
    const cleared = deleting && text === ''

    const timeout = setTimeout(
      () => {
        if (done) {
          setDeleting(true)
          return
        }
        if (cleared) {
          setDeleting(false)
          setIndex((i) => (i + 1) % words.length)
          return
        }
        setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1))
      },
      done ? 1900 : deleting ? 32 : 62
    )

    return () => clearTimeout(timeout)
  }, [text, deleting, index, words])

  return (
    <span className="font-medium text-[var(--color-ink)]">
      {text}
      <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-[var(--color-gold)]" />
    </span>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-[100svh] flex-col overflow-hidden pt-24 pb-0 sm:pt-28 lg:pt-24"
    >
      <div className="site-shell relative grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.div variants={item}>
            <span className="eyebrow">
              <span className="eyebrow-dot" />
              Open to opportunities
            </span>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-7 font-mono text-sm font-medium tracking-wide text-[var(--color-navy)] sm:mt-8"
          >
            Hi, I&rsquo;m
          </motion.p>

          <motion.h1
            variants={item}
            className="heading-xl mt-2 text-[clamp(2.75rem,7.5vw,6.1rem)]"
          >
            <span className="block">Muhammad</span>
            <span className="block">Ahmad Bajwa</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 min-h-[2rem] text-lg font-medium text-[var(--color-ink)] sm:mt-6 sm:text-xl md:text-2xl"
          >
            <span className="text-[var(--color-gold-deep)]">&gt; </span>
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:mt-7 sm:text-lg md:text-xl"
          >
            Building full stack products on solid fundamentals &mdash; from ERD to secure API &mdash;
            while leading public relations at the{' '}
            <span className="font-semibold text-[var(--color-ink)]">
              Cyber Security Society, UET Lahore
            </span>
            .
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
            <Link to="/projects" className="btn-primary">
              Explore my work
              <span aria-hidden>&rarr;</span>
            </Link>

            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
              LinkedIn Profile
            </a>

            <a
              href={`${import.meta.env.BASE_URL}${profile.resume}`}
              download="Muhammad-Ahmad-Bajwa-CV.pdf"
              className="btn-ghost"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z" />
              </svg>
              Download CV
            </a>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4"
          >
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--color-line)] bg-white/70 px-3 py-3.5 text-center sm:px-4 sm:py-4"
              >
                <dt className="heading-md text-2xl sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-[11px] font-medium leading-tight text-[var(--color-ink-soft)] sm:text-xs">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end"
        >
          <div className="portrait-frame relative mx-auto aspect-[4/5] w-full max-h-[min(72vh,720px)] lg:ml-auto lg:max-h-[min(78vh,760px)] lg:max-w-[500px] xl:max-w-[540px]">
            <img
              src={portrait}
              alt={`${profile.name} portrait`}
              className="h-full w-full object-cover object-top"
              fetchPriority="high"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-ink)]/85 via-[var(--color-ink)]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 z-[2] p-5 sm:p-6">
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/80 uppercase">
                {profile.location}
              </p>
              <p className="font-display mt-1 text-lg font-bold text-white sm:text-xl">
                {profile.name}
              </p>
              <p className="text-sm text-white/75">CS-29 · UET Lahore</p>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-auto overflow-hidden border-y border-[var(--color-line)] bg-white/40 py-3 sm:py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--color-paper)] to-transparent sm:w-24" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--color-paper)] to-transparent sm:w-24" />
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap sm:gap-10">
          {[...skillCloud, ...skillCloud].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="font-mono text-xs tracking-[0.14em] text-[var(--color-muted)] uppercase sm:text-sm"
            >
              {skill}
              <span className="ml-8 text-[var(--color-royal)]/35 sm:ml-10">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
