import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import HeroCore from '../three/HeroCore'
import { profile, skillCloud } from '../data/profile'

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
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
}

export default function Hero() {
  return (
    <section id="home" className="relative z-10 min-h-screen overflow-hidden pt-32 pb-16">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[80vh] nebula-veil" />
      <div className="pointer-events-none absolute top-1/4 -left-40 h-[520px] w-[520px] rounded-full bg-violet-600/8 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-[480px] w-[480px] rounded-full bg-fuchsia-500/6 blur-[130px]" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-4">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.2em] text-slate-300 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 [animation:pulse-ring_1.8s_ease-out_infinite]" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to opportunities
            </span>
          </motion.div>

          <motion.p variants={item} className="mt-8 font-mono text-sm text-slate-400">
            Hi, I&rsquo;m
          </motion.p>

          <motion.h1
            variants={item}
            className="mt-2 text-[clamp(2.6rem,7.2vw,5.4rem)] leading-[0.98] font-extrabold tracking-tight"
          >
            <span className="block text-white">Muhammad</span>
            <span className="text-gradient block">Ahmad Bajwa</span>
          </motion.h1>

          <motion.div variants={item} className="mt-6 text-lg sm:text-xl md:text-2xl">
            <span className="text-slate-500">&gt; </span>
            <Typewriter words={profile.roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            Building full stack products on solid fundamentals &mdash; from ERD to secure API &mdash;
            while leading public relations at the{' '}
            <span className="text-emerald-300">Cyber Security Society, UET Lahore</span>.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="group relative overflow-hidden rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-500 p-[1.5px] shadow-[0_0_40px_-10px_rgba(168,85,247,0.9)] transition hover:shadow-[0_0_55px_-8px_rgba(168,85,247,1)]"
            >
              <span className="flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-semibold text-white transition group-hover:bg-transparent group-hover:text-slate-950">
                Explore my work
                <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
              </span>
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="glass rounded-full px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-fuchsia-400/40 hover:text-white"
            >
              LinkedIn Profile
            </a>
          </motion.div>

          <motion.dl variants={item} className="mt-14 grid max-w-lg grid-cols-2 gap-4 sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl px-4 py-4 text-center">
                <dt className="text-gradient text-2xl font-bold">{stat.value}</dt>
                <dd className="mt-1 text-[11px] leading-tight text-slate-400">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.86 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="relative h-[380px] sm:h-[480px] lg:h-[640px]"
        >
          <HeroCore />
          <div className="pointer-events-none absolute inset-x-8 bottom-6 h-px bg-gradient-to-r from-transparent via-violet-400/45 to-transparent" />
        </motion.div>
      </div>

      <div className="relative mt-16 overflow-hidden border-y border-white/5 py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-28 bg-gradient-to-r from-black to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-28 bg-gradient-to-l from-black to-transparent" />
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...skillCloud, ...skillCloud].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="font-mono text-sm tracking-[0.14em] text-slate-500 uppercase"
            >
              {skill}
              <span className="ml-10 text-violet-500/50">&#10022;</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
