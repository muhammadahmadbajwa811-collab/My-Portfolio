import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import { education, profile } from '../data/profile'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow={"Orbit 01 \u00B7 About me"}
        title={
          <>
            Fundamentals first,
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            <span className="text-gradient">then everything else.</span>
          </>
        }
        subtitle="A short look at who I am, what I build, and the path that got me here."
      />

      <div className="flex flex-col gap-4 sm:gap-5">
        {profile.about.map((paragraph, index) => (
          <motion.p
            key={index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.65, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass w-full rounded-2xl p-5 text-[15px] leading-[1.75] text-slate-300 sm:p-6 sm:text-base md:leading-[1.8]"
          >
            {paragraph}
          </motion.p>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-70px' }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="mt-14 sm:mt-16 md:mt-20"
      >
        <div className="mb-8 max-w-3xl sm:mb-10">
          <span className="glass inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-sky-200 uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-300 shadow-[0_0_10px_2px_rgba(125,211,252,0.9)]" />
            Orbit 01B {'\u00B7'} Academic path
          </span>
          <h3 className="mt-4 text-[1.65rem] leading-[1.15] font-bold tracking-tight text-white sm:mt-5 sm:text-3xl md:text-4xl lg:text-5xl">
            Education &amp; <span className="text-gradient">academic journey</span>
          </h3>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400 sm:mt-4 sm:text-base md:text-lg">
            From school science foundations to my Bachelor&rsquo;s in Computer Science at UET Lahore.
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:gap-5">
          {education.map((entry, index) => (
            <motion.article
              key={entry.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              style={{ '--accent': entry.accent }}
              className="glass flex h-full flex-col rounded-2xl p-5 transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--accent)]/35 hover:shadow-[0_22px_50px_-32px_var(--accent)] sm:rounded-3xl sm:p-6"
            >
              <div className="flex items-start gap-3 sm:gap-4">
                <span
                  className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border bg-white sm:h-14 sm:w-14 sm:rounded-2xl"
                  style={{ borderColor: `${entry.accent}44` }}
                >
                  <img
                    src={entry.logo}
                    alt={`${entry.school} logo`}
                    className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                    loading="lazy"
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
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
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[10px] whitespace-nowrap text-slate-400 sm:text-[11px]">
                      {entry.period}
                    </span>
                  </div>

                  <h4 className="mt-3 text-base leading-snug font-semibold text-white sm:text-lg">
                    {entry.degree}
                  </h4>
                  <p className="mt-1.5 text-sm leading-snug" style={{ color: entry.accent }}>
                    {entry.school}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:mt-5">{entry.note}</p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
