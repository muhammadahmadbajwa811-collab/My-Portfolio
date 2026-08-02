import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import { skills } from '../data/profile'

const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0)

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow={"02 \u00B7 Capabilities"}
        title={
          <>
            The stack I <span className="text-[var(--color-ink)]">build with</span>
          </>
        }
        subtitle={`${totalSkills} skills across languages, the full web stack, cybersecurity and computer science fundamentals \u2014 built up through coursework, internships and certifications.`}
      />

      <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
        {skills.map((group, index) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.65, delay: Math.min(index, 3) * 0.07, ease: [0.22, 1, 0.36, 1] }}
            className="md:last:col-span-2"
          >
            <div className="glass h-full rounded-xl p-5 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="h-8 w-1 rounded-full bg-[var(--color-gold)]" />
                <h3 className="heading-md text-xl sm:text-2xl">
                  {group.group}
                </h3>
                <span className="ml-auto font-mono text-xs font-medium text-[var(--color-navy)]">
                  {String(group.items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-[var(--color-line)] bg-white px-3 py-1.5 text-[13px] font-medium text-[var(--color-ink)] sm:px-3.5 sm:py-2 sm:text-sm"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
