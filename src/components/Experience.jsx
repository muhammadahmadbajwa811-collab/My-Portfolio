import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import { experience } from '../data/profile'

export default function Experience() {
  const trackRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 55%'],
  })
  const height = useSpring(useTransform(scrollYProgress, [0, 1], ['0%', '100%']), {
    stiffness: 90,
    damping: 26,
  })

  return (
    <Section id="experience">
      <SectionHeading
        eyebrow="Orbit 03 &middot; Mission log"
        title={
          <>
            Experience &amp; <span className="text-gradient">leadership</span>
          </>
        }
        subtitle="Internships and society leadership that turned coursework into shipped, real-world practice."
      />

      <div ref={trackRef} className="relative pl-8 sm:pl-12">
        <div className="absolute top-2 bottom-2 left-[9px] w-px bg-white/8 sm:left-[13px]" />
        <motion.div
          style={{ height }}
          className="absolute top-2 left-[9px] w-px bg-gradient-to-b from-sky-400 via-violet-500 to-fuchsia-400 shadow-[0_0_14px_1px_rgba(168,85,247,0.7)] sm:left-[13px]"
        />

        <div className="space-y-8">
          {experience.map((job, index) => (
            <motion.article
              key={job.company}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.75, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative"
            >
              <span
                className="absolute top-8 -left-8 grid h-[19px] w-[19px] place-items-center rounded-full border-2 border-black sm:-left-12"
                style={{ background: job.accent, boxShadow: `0 0 16px 2px ${job.accent}bb` }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-black" />
              </span>

              <div
                style={{ '--accent': job.accent }}
                className="glass rounded-3xl p-7 transition duration-500 group-hover:-translate-y-1 group-hover:border-[color:var(--accent)]/35 group-hover:shadow-[0_28px_65px_-32px_var(--accent)] sm:p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    {job.logo && (
                      <span
                        className="grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-2xl border bg-white"
                        style={{ borderColor: `${job.accent}44` }}
                      >
                        <img
                          src={job.logo}
                          alt={`${job.company} logo`}
                          className="h-11 w-11 object-contain"
                          loading="lazy"
                        />
                      </span>
                    )}
                    <div>
                      <h3 className="text-xl font-bold text-white sm:text-2xl">{job.role}</h3>
                      <p className="mt-1.5 text-base font-medium" style={{ color: job.accent }}>
                        {job.company}
                      </p>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                        {job.type}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[11px] whitespace-nowrap text-slate-300">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-6 space-y-3">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm leading-relaxed text-slate-400">
                      <span
                        className="mt-[9px] h-1 w-1 shrink-0 rounded-full"
                        style={{ background: job.accent }}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </Section>
  )
}
