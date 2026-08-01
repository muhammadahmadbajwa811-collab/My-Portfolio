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
    <span className="font-mono text-sky-300">
      {text}
      <span className="ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] animate-pulse bg-sky-300" />
    </span>
  )
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative z-10 flex min-h-[100svh] flex-col overflow-hidden pt-24 pb-0 sm:pt-28 md:pt-28 lg:pt-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[70vh] nebula-veil" />

      <div className="site-shell relative grid flex-1 items-center gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 xl:gap-14 lg:py-8">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0">
          <motion.div variants={item}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-2 font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.2em]">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 [animation:pulse-ring_1.8s_ease-out_infinite]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-6 font-mono text-sm text-slate-400 sm:mt-8">
            Hi, I&rsquo;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 text-[clamp(2.2rem,6.5vw,5.6rem)] leading-[0.98] font-extrabold tracking-tight"
          >
            <span className="block text-white">Muhammad</span>
            <span className="text-gradient block">Ahmad Bajwa</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 min-h-[2rem] text-base sm:mt-6 sm:text-lg md:text-xl lg:text-2xl"
          >
            <span className="text-slate-500">&gt; </span>
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:mt-7 sm:text-base md:text-lg"
          >
            Building full stack products on solid fundamentals &mdash; from ERD to secure API &mdash;
            while leading public relations at the{' '}
            <span className="text-emerald-300">Cyber Security Society, UET Lahore</span>.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
            <Link
              to="/projects"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-500 p-[1.5px] shadow-[0_0_40px_-10px_rgba(168,85,247,0.9)] transition hover:shadow-[0_0_55px_-8px_rgba(168,85,247,1)]"
            >
              <span className="flex items-center gap-2 rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition group-hover:bg-transparent group-hover:text-slate-950 sm:px-7 sm:py-3.5">
                Explore my work
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </Link>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass rounded-full px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-fuchsia-400/40 hover:text-white sm:px-7 sm:py-3.5"
            >
              LinkedIn Profile
            </a>

            <a
              href={`${import.meta.env.BASE_URL}${profile.resume}`}
              download="Muhammad-Ahmad-Bajwa-Resume.pdf"
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-slate-200 transition hover:border-sky-400/40 hover:text-white sm:px-7 sm:py-3.5"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden>
                <path d="M12 3a1 1 0 0 1 1 1v9.59l2.3-2.3a1 1 0 1 1 1.4 1.42l-4 4a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.42L11 13.59V4a1 1 0 0 1 1-1zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1z" />
              </svg>
              Download Resume
            </a>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4"
          >
            {profile.stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl px-3 py-3.5 text-center sm:px-4 sm:py-4">
                <dt className="text-gradient text-xl font-bold sm:text-2xl">{stat.value}</dt>
                <dd className="mt-1 text-[10px] leading-tight text-slate-400 sm:text-[11px]">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm sm:max-w-md lg:mx-0 lg:max-w-none lg:justify-self-end lg:self-stretch"
        >
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-full bg-violet-600/15 blur-[70px] sm:-inset-10 sm:blur-[90px]" />

          <div className="relative mx-auto aspect-[4/5] w-full max-h-[min(72vh,720px)] overflow-hidden rounded-[1.6rem] bg-gradient-to-br from-sky-400/45 via-violet-500/35 to-fuchsia-500/45 p-[2px] shadow-[0_30px_80px_-40px_rgba(168,85,247,0.85)] sm:rounded-[2rem] lg:ml-auto lg:max-h-[min(78vh,780px)] lg:max-w-[520px] xl:max-w-[560px]">
            <div className="relative h-full overflow-hidden rounded-[1.5rem] bg-[#080a18] sm:rounded-[1.9rem]">
              <img
                src={portrait}
                alt={`${profile.name} portrait`}
                className="h-full w-full object-cover object-top"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <p className="font-mono text-[10px] tracking-[0.22em] text-sky-300 uppercase">
                  {profile.location}
                </p>
                <p className="mt-1 text-lg font-bold text-white sm:text-xl">{profile.name}</p>
                <p className="text-sm text-slate-300">CS-29 · UET Lahore</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="relative mt-auto overflow-hidden border-y border-white/5 py-3 sm:py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-black to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-black to-transparent sm:w-28" />
        <div className="animate-marquee flex w-max gap-8 whitespace-nowrap sm:gap-10">
          {[...skillCloud, ...skillCloud].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="font-mono text-xs tracking-[0.14em] text-slate-500 uppercase sm:text-sm"
            >
              {skill}
              <span className="ml-8 text-violet-500/50 sm:ml-10">&#10022;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
