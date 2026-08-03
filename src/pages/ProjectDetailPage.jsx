import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { getProjectById, profile } from '../data/profile'

const BASE = import.meta.env.BASE_URL

function GitHubIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.7.82.58A12.01 12.01 0 0 0 24 12c0-6.63-5.37-12-12-12z"
      />
    </svg>
  )
}

function LinkedInIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path
        fill="currentColor"
        d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"
      />
    </svg>
  )
}

export default function ProjectDetailPage() {
  const { projectId } = useParams()
  const project = getProjectById(projectId)

  if (!project) {
    return <Navigate to="/projects" replace />
  }

  const credits = project.credits || {}

  return (
    <div className="pt-20 sm:pt-24">
      <div className="site-shell pb-16">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[var(--color-muted)] uppercase transition underline-offset-4 hover:underline"
        >
          <span aria-hidden>&larr;</span> Back to projects
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-md border border-[var(--color-line)] bg-white px-3 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--color-ink)] uppercase">
              {project.tag}
            </span>
            <span className="font-mono text-xs text-[var(--color-muted)]">{project.year}</span>
          </div>

          <h1 className="heading-xl mt-5 text-[2.1rem] sm:text-4xl md:text-5xl">{project.title}</h1>
          <span className="gold-rule" aria-hidden />
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:text-lg">
            {project.summary}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub repository
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-ghost">
                Live site
                <span aria-hidden>&rarr;</span>
              </a>
            )}
            {project.linkedin && (
              <a href={project.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
                <LinkedInIcon className="h-4 w-4" />
                View on LinkedIn
              </a>
            )}
          </div>

          {project.videoEmbedId && (
            <section className="mt-12">
              <h2 className="heading-md text-xl sm:text-2xl">Project video</h2>
              <span className="gold-rule gold-rule-sm" aria-hidden />
              <div className="glass mt-5 overflow-hidden rounded-xl">
                <div className="relative aspect-[4/5] w-full bg-[var(--color-navy-deep)] sm:aspect-video">
                  <iframe
                    title={`${project.title} LinkedIn video`}
                    src={`https://www.linkedin.com/embed/feed/update/urn:li:activity:${project.videoEmbedId}?compact=1`}
                    className="absolute inset-0 h-full w-full border-0"
                    allowFullScreen
                    loading="lazy"
                  />
                </div>
              </div>
            </section>
          )}

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.4fr_0.8fr] lg:gap-8">
            <div className="space-y-6">
              <section className="glass rounded-xl p-5 sm:p-7">
                <h2 className="heading-md text-xl sm:text-2xl">Overview</h2>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)] sm:text-base">
                  {project.overview}
                </p>
              </section>

              <section className="glass rounded-xl p-5 sm:p-7">
                <h2 className="heading-md text-xl sm:text-2xl">What I built</h2>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <ul className="mt-4 space-y-2.5 border-l border-[var(--color-line)] pl-4">
                  {project.details.map((detail) => (
                    <li
                      key={detail}
                      className="text-[15px] leading-relaxed text-[var(--color-ink-soft)]"
                    >
                      {detail}
                    </li>
                  ))}
                </ul>
              </section>

              {project.learnings?.length > 0 && (
                <section className="glass rounded-xl p-5 sm:p-7">
                  <h2 className="heading-md text-xl sm:text-2xl">What I learned</h2>
                  <span className="gold-rule gold-rule-sm" aria-hidden />
                  <ul className="mt-4 space-y-2.5 border-l border-[var(--color-line)] pl-4">
                    {project.learnings.map((item) => (
                      <li
                        key={item}
                        className="text-[15px] leading-relaxed text-[var(--color-ink-soft)]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>

            <aside className="space-y-5">
              <section className="glass rounded-xl p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-navy)] uppercase">
                  Tech stack
                </p>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--color-line)] bg-white px-2.5 py-1.5 font-mono text-[11px] text-[var(--color-ink)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              <section className="glass rounded-xl p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-navy)] uppercase">
                  Credits
                </p>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <div className="mt-4 space-y-3 text-sm text-[var(--color-ink-soft)]">
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                      Developer
                    </p>
                    <p className="mt-1 font-medium text-[var(--color-ink)]">{profile.name}</p>
                  </div>
                  {credits.org && (
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                        Organization
                      </p>
                      <p className="mt-1 font-medium text-[var(--color-ink)]">{credits.org}</p>
                    </div>
                  )}
                  {credits.supervisor && (
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                        Supervisor
                      </p>
                      <p className="mt-1 font-medium text-[var(--color-ink)]">
                        {credits.supervisor}
                      </p>
                    </div>
                  )}
                  {credits.teammates?.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                        Teammates
                      </p>
                      <p className="mt-1 font-medium text-[var(--color-ink)]">
                        {credits.teammates.join(', ')}
                      </p>
                    </div>
                  )}
                  {credits.thanks && (
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--color-muted)] uppercase">
                        Special thanks
                      </p>
                      <p className="mt-1 font-medium text-[var(--color-ink)]">{credits.thanks}</p>
                    </div>
                  )}
                </div>
              </section>

              <section className="glass rounded-xl p-5 sm:p-6">
                <p className="font-mono text-[11px] font-semibold tracking-[0.16em] text-[var(--color-navy)] uppercase">
                  Links
                </p>
                <span className="gold-rule gold-rule-sm" aria-hidden />
                <div className="mt-4 flex flex-col gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]"
                    >
                      <GitHubIcon className="h-4 w-4 text-[var(--color-navy)]" />
                      View on GitHub
                      <span className="ml-auto text-[var(--color-navy)]" aria-hidden>
                        &rarr;
                      </span>
                    </a>
                  )}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]"
                    >
                      Open live site
                      <span className="ml-auto text-[var(--color-navy)]" aria-hidden>
                        &rarr;
                      </span>
                    </a>
                  )}
                  {project.linkedin && (
                    <a
                      href={project.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]"
                    >
                      <LinkedInIcon className="h-4 w-4 text-[var(--color-navy)]" />
                      View on LinkedIn
                      <span className="ml-auto text-[var(--color-navy)]" aria-hidden>
                        &rarr;
                      </span>
                    </a>
                  )}
                  {project.documents?.map((doc) => (
                    <a
                      key={doc.file}
                      href={`${BASE}${doc.file}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-3 rounded-lg border border-[var(--color-line)] bg-white px-4 py-3 text-sm font-medium text-[var(--color-ink)] transition hover:border-[var(--color-gold-deep)]"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[var(--color-navy)]" aria-hidden>
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 7V3.5L18.5 9H15zM8 13h8v1.5H8V13zm0 3h8v1.5H8V16zm0-6h5V11H8V10z" />
                      </svg>
                      {doc.title}
                      <span className="ml-auto text-[var(--color-navy)]" aria-hidden>
                        &rarr;
                      </span>
                    </a>
                  ))}
                </div>
              </section>
            </aside>
          </div>

          {project.documents?.length > 0 && (
            <section className="glass mt-10 w-full rounded-xl p-5 sm:p-7 lg:p-8">
              <h2 className="heading-md text-xl sm:text-2xl">Project documents</h2>
              <span className="gold-rule gold-rule-sm" aria-hidden />
              <div className="mt-6 space-y-8">
                {project.documents.map((doc) => {
                  const href = `${BASE}${doc.file}`
                  return (
                    <div key={doc.file}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0 max-w-3xl">
                          <h3 className="text-base font-semibold text-[var(--color-ink)] sm:text-lg">
                            {doc.title}
                          </h3>
                          {doc.description && (
                            <p className="mt-1 text-sm text-[var(--color-ink-soft)]">
                              {doc.description}
                            </p>
                          )}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="btn-ghost !px-3.5 !py-2 text-xs"
                          >
                            Open PDF
                          </a>
                          <a href={href} download className="btn-primary !px-3.5 !py-2 text-xs">
                            Download
                          </a>
                        </div>
                      </div>
                      <div className="mt-4 overflow-hidden rounded-lg border border-[var(--color-line)] bg-white">
                        <iframe
                          title={doc.title}
                          src={`${href}#view=FitH`}
                          className="h-[70vh] min-h-[32rem] w-full border-0 lg:h-[78vh]"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </section>
          )}
        </motion.article>
      </div>
    </div>
  )
}
