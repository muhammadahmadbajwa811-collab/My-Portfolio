import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import TiltCard from './ui/TiltCard'
import { education, profile } from '../data/profile'
import portrait from '../assets/ahmad.png'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow="Orbit 01 &middot; About me"
        title={
          <>
            Fundamentals first,
            <br />
            <span className="text-gradient">then everything else.</span>
          </>
        }
      />

      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <TiltCard glow="#a855f7" intensity={13} className="mx-auto max-w-sm lg:max-w-none">
            <div className="relative rounded-3xl bg-gradient-to-br from-sky-400/40 via-violet-500/30 to-fuchsia-500/40 p-[1.5px]">
              <div className="relative overflow-hidden rounded-3xl bg-[#080a18]">
                <img
                  src={portrait}
                  alt={`${profile.name} portrait`}
                  className="aspect-[4/5] w-full scale-105 object-cover object-top transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(transparent_0px,transparent_2px,rgba(192,132,252,0.05)_3px)] bg-[length:100%_4px]" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-mono text-[10px] tracking-[0.24em] text-sky-300 uppercase">
                    {profile.location}
                  </p>
                  <p className="mt-1.5 text-xl font-bold text-white">{profile.name}</p>
                  <p className="text-sm text-slate-400">CS-29 &middot; UET Lahore</p>
                </div>
              </div>
            </div>
          </TiltCard>

          <div className="pointer-events-none absolute -inset-8 -z-10 rounded-full bg-violet-600/10 blur-[90px]" />
        </motion.div>

        <div>
          <div className="space-y-5">
            {profile.about.map((paragraph, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-70px' }}
                transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="text-base leading-[1.85] text-slate-400 sm:text-[17px]"
              >
                {paragraph}
              </motion.p>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-10"
          >
            <h3 className="font-mono text-[11px] tracking-[0.24em] text-slate-500 uppercase">
              Education
            </h3>

            <div className="mt-4 space-y-4">
              {education.map((entry) => (
                <div
                  key={entry.degree}
                  style={{ '--accent': entry.accent }}
                  className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--accent)]/35 hover:shadow-[0_22px_50px_-32px_var(--accent)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-start gap-4">
                      <span
                        className="mt-0.5 grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border bg-white"
                        style={{ borderColor: `${entry.accent}44` }}
                      >
                        <img
                          src={entry.logo}
                          alt={`${entry.school} logo`}
                          className="h-10 w-10 object-contain"
                          loading="lazy"
                        />
                      </span>
                      <div>
                        <p className="text-lg leading-snug font-semibold text-white">
                          {entry.degree}
                        </p>
                        <p className="mt-1 text-sm" style={{ color: entry.accent }}>
                          {entry.school}
                        </p>
                      </div>
                    </div>
                    <span className="flex items-center gap-2">
                      <span
                        className="rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold"
                        style={{
                          color: entry.accent,
                          borderColor: `${entry.accent}44`,
                          background: `${entry.accent}12`,
                        }}
                      >
                        {entry.badge}
                      </span>
                      <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] whitespace-nowrap text-slate-400">
                        {entry.period}
                      </span>
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-400">{entry.note}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </Section>
  )
}
