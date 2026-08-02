import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import { education, profile } from '../data/profile'

export default function About() {
  return (
    <Section id="about">
      <SectionHeading
        eyebrow={"01 \u00B7 About me"}
        title={
          <>
            Fundamentals first,
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            <span className="text-[var(--color-ink)]">then everything else.</span>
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
            className="glass w-full rounded-xl p-5 text-base leading-[1.75] text-[var(--color-ink-soft)] sm:p-6 sm:text-lg md:leading-[1.8]"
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
          <span className="eyebrow">
            <span className="eyebrow-dot" />
            01B {'\u00B7'} Academic path
          </span>
          <h3 className="heading-xl mt-5 text-[2rem] sm:mt-6 sm:text-3xl md:text-4xl lg:text-5xl">
            Education &amp; academic journey
          </h3>
          <span className="gold-rule" aria-hidden />
          <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-soft)] sm:mt-4 sm:text-lg md:text-xl">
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
              className="glass relative rounded-xl p-5 sm:p-6 md:p-7"
            >
              <div className="absolute top-5 right-5 text-right sm:top-6 sm:right-6 md:top-7 md:right-7">
                <p className="heading-sm text-base text-[var(--color-navy)] sm:text-lg">
                  {entry.badge}
                </p>
                <span className="gold-rule gold-rule-sm ml-auto" aria-hidden />
                <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.08em] whitespace-nowrap text-[var(--color-ink-soft)] sm:text-xs">
                  {entry.period}
                </p>
              </div>

              <div className="flex items-start gap-3 pr-[6.5rem] sm:gap-4 sm:pr-[7.5rem]">
                <span className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--color-line)] bg-white sm:h-14 sm:w-14">
                  <img
                    src={entry.logo}
                    alt={`${entry.school} logo`}
                    className="h-9 w-9 object-contain sm:h-11 sm:w-11"
                    loading="lazy"
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <h4 className="heading-sm text-lg sm:text-xl md:text-2xl">
                    {entry.degree}
                  </h4>
                  <p className="mt-1.5 text-base font-medium leading-snug text-[var(--color-ink)]">
                    {entry.school}
                  </p>
                </div>
              </div>

              <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:mt-5 sm:text-base">
                {entry.note}
              </p>
            </motion.article>
          ))}
        </div>
      </motion.div>
    </Section>
  )
}
