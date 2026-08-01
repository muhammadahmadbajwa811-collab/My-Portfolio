import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import TiltCard from './ui/TiltCard'
import { skills } from '../data/profile'

const totalSkills = skills.reduce((sum, group) => sum + group.items.length, 0)

export default function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Orbit 02 &middot; Star charts"
        title={
          <>
            The stack I <span className="text-gradient">build with</span>
          </>
        }
        subtitle={`${totalSkills} skills across languages, the full web stack, cybersecurity and computer science fundamentals — built up through coursework, internships and certifications.`}
      />

      <div className="grid gap-6 md:grid-cols-2">
        {skills.map((group, index) => (
          <motion.div
            key={group.group}
            initial={{ opacity: 0, y: 42 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.7, delay: index * 0.09, ease: [0.22, 1, 0.36, 1] }}
            className="md:last:col-span-2"
          >
            <TiltCard glow={group.accent} intensity={8}>
              <div className="glass h-full rounded-3xl p-7">
                <div className="flex items-center gap-3">
                  <span
                    className="h-9 w-1.5 rounded-full"
                    style={{
                      background: group.accent,
                      boxShadow: `0 0 18px 1px ${group.accent}aa`,
                    }}
                  />
                  <h3 className="text-lg font-semibold text-white">{group.group}</h3>
                  <span className="ml-auto font-mono text-[11px] text-slate-600">
                    {String(group.items.length).padStart(2, '0')}
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{ '--accent': group.accent }}
                      className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-[13px] text-slate-300 transition duration-300 hover:-translate-y-0.5 hover:border-[color:var(--accent)]/45 hover:text-white hover:shadow-[0_10px_26px_-14px_var(--accent)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
