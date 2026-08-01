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
        eyebrow={"Orbit 03 \u00B7 Mission log"}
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
                className="glass rounded-3xl p-5 transition duration-500 group-hover:-translate-y-1 group-hover:border-[color:var(--accent)]/35 group-hover:shadow-[0_28px_65px_-32px_var(--accent)] sm:p-7 md:p-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                    {job.logo && (
                      <span
                        className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl border bg-white sm:h-14 sm:w-14"
                        style={{ borderColor: `${job.accent}44` }}
                      >
                        <img
                          src={job.logo}
                          alt={`${job.company} logo`}
                          className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                          loading="lazy"
                        />
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3 className="text-lg font-bold text-white sm:text-xl md:text-2xl">{job.role}</h3>
                      <p className="mt-1.5 text-base font-medium" style={{ color: job.accent }}>
                        {job.company}
                      </p>
                      <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-slate-500 uppercase">
                        {job.type}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-[10px] whitespace-nowrap text-slate-300 sm:px-4 sm:text-[11px]">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[13px] leading-relaxed text-slate-400 sm:text-sm"
                    >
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
