import { motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import { projects } from '../data/profile'

export default function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow={"04 \u00B7 Projects"}
        title={
          <>
            Projects I have <span className="text-[var(--color-ink)]">shipped</span>
          </>
        }
        subtitle={
          'Full stack platforms, desktop apps, console games, hardware systems and departmental web work \u2014 each taken from idea to a working build.'
        }
      />

      <div className="grid gap-5 sm:gap-7 lg:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-70px' }}
            transition={{ duration: 0.7, delay: (index % 2) * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <div className="glass relative flex h-full flex-col overflow-hidden rounded-xl p-5 sm:p-7 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-md border border-[var(--color-line)] bg-white px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)] uppercase">
                  {project.tag}
                </span>
                <span className="font-mono text-xs text-[var(--color-muted)]">{project.year}</span>
              </div>

              <h3 className="heading-md mt-5 break-words text-2xl sm:mt-6 sm:text-3xl md:text-[2.1rem]">
                {project.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:mt-4 sm:text-base">
                {project.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-l border-[var(--color-line)] pl-4">
                {project.details.map((detail) => (
                  <li key={detail} className="text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                    {detail}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-7">
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--color-line)] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-royal)] underline-offset-4 hover:underline"
                >
                  {project.linkLabel}
                  <span aria-hidden>&rarr;</span>
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}
