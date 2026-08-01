import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import TiltCard from './ui/TiltCard'
import { projects } from '../data/profile'

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow={"Orbit 04 \u00B7 Launches"}
        title={
          <>
            Projects I have <span className="text-gradient">shipped</span>
          </>
        }
        subtitle={"Full stack platforms, desktop apps, console games, hardware systems and departmental web work \u2014 each taken from idea to a working build."}
      />

      <div className="grid gap-5 sm:gap-7 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 54 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.75, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <TiltCard glow={project.accent} intensity={7} className="h-full">
              <div className="glass relative flex h-full flex-col overflow-hidden rounded-3xl p-5 sm:p-7 md:p-8">
                <div
                  className="pointer-events-none absolute -top-28 -right-24 hidden h-56 w-56 rounded-full opacity-25 blur-[70px] transition-opacity duration-500 group-hover:opacity-45 md:block"
                  style={{ background: project.accent }}
                />

                <div className="flex items-start justify-between gap-4">
                  <span
                    className="rounded-full border px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase"
                    style={{
                      color: project.accent,
                      borderColor: `${project.accent}44`,
                      background: `${project.accent}12`,
                    }}
                  >
                    {project.tag}
                  </span>
                  <span className="font-mono text-xs text-slate-600">{project.year}</span>
                </div>

                <h3 className="mt-5 text-xl font-bold break-words text-white sm:mt-6 sm:text-2xl md:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-3 text-[13px] leading-relaxed text-slate-400 sm:mt-4 sm:text-sm">
                  {project.summary}
                </p>

                <ul className="mt-6 space-y-2.5 border-l pl-4" style={{ borderColor: `${project.accent}33` }}>
                  {project.details.map((detail) => (
                    <li key={detail} className="text-[13px] leading-relaxed text-slate-500">
                      {detail}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/12 bg-black/40 px-2.5 py-1.5 font-mono text-[11px] text-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3"
                    style={{ color: project.accent }}
                  >
                    {project.linkLabel}
                    <span aria-hidden>&rarr;</span>
                  </a>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
