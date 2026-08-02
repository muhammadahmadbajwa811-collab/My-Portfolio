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
        eyebrow={"03 \u00B7 Experience"}
        title={
          <>
            Experience &amp; <span className="text-[var(--color-ink)]">leadership</span>
          </>
        }
        subtitle="Internships and society leadership that turned coursework into shipped, real-world practice."
      />

      <div ref={trackRef} className="relative pl-8 sm:pl-12">
        <div className="absolute top-2 bottom-2 left-[9px] w-px bg-[var(--color-line)] sm:left-[13px]" />
        <motion.div
          style={{ height }}
          className="absolute top-2 left-[9px] w-px bg-[var(--color-navy)] sm:left-[13px]"
        />

        <div className="space-y-8">
          {experience.map((job, index) => (
            <motion.article
              key={job.company}
              initial={{ opacity: 0, x: 32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="absolute top-8 -left-8 grid h-[19px] w-[19px] place-items-center rounded-full border-2 border-[var(--color-paper)] bg-[var(--color-navy)] sm:-left-12">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-gold)]" />
              </span>

              <div className="glass rounded-xl p-5 sm:p-7 md:p-8">
                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-4">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                    {job.logo && (
                      <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--color-line)] bg-white sm:h-14 sm:w-14">
                        <img
                          src={job.logo}
                          alt={`${job.company} logo`}
                          className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                          loading="lazy"
                        />
                      </span>
                    )}
                    <div className="min-w-0">
                      <h3 className="heading-md text-xl sm:text-2xl md:text-[1.65rem]">
                        {job.role}
                      </h3>
                      <p className="mt-1.5 text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                        {job.company}
                      </p>
                      <p className="mt-1 font-mono text-xs font-medium tracking-[0.12em] text-[var(--color-navy)] uppercase">
                        {job.type}
                      </p>
                    </div>
                  </div>
                  <span className="w-fit rounded-md border border-[var(--color-line)] bg-white/80 px-3 py-1.5 font-mono text-[10px] whitespace-nowrap text-[var(--color-muted)] sm:px-4 sm:text-[11px]">
                    {job.period}
                  </span>
                </div>

                <ul className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:text-base"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-gold)]" />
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
