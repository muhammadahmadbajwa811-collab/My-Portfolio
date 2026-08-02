import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import { certificationFilters, certifications } from '../data/profile'

const BASE = import.meta.env.BASE_URL
const ROYAL = '#003366'

function SealIcon({ color }) {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" fill="none" aria-hidden>
      <circle cx="24" cy="19" r="12.5" stroke={color} strokeWidth="1.6" opacity="0.55" />
      <circle cx="24" cy="19" r="8" stroke={color} strokeWidth="1.2" opacity="0.85" />
      <path
        d="m20.5 19 2.6 2.7 4.9-5.2"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17.5 30.5 15 44l9-4.6L33 44l-2.5-13.5"
        stroke={color}
        strokeWidth="1.6"
        strokeLinejoin="round"
        opacity="0.75"
      />
    </svg>
  )
}

export default function Certifications() {
  const [filter, setFilter] = useState('All')

  const counts = useMemo(() => {
    return certificationFilters.reduce((acc, key) => {
      acc[key] =
        key === 'All'
          ? certifications.length
          : certifications.filter((cert) => cert.category === key).length
      return acc
    }, {})
  }, [])

  const visible = useMemo(
    () =>
      filter === 'All'
        ? certifications
        : certifications.filter((cert) => cert.category === filter),
    [filter]
  )

  return (
    <Section id="certifications">
      <SectionHeading
        eyebrow={"05 \u00B7 Credentials"}
        title={
          <>
            Licenses &amp; <span className="text-[var(--color-ink)]">certifications</span>
          </>
        }
        subtitle={
          'Credentials from Google, Coursera, LinkedIn Learning and DigiSkills.pk, plus internships, bootcamps and competitions \u2014 each shown with its original certificate. Tap any card to open the full image.'
        }
      />

      <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:mx-0 sm:mb-10 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {certificationFilters.map((key) => {
          const active = filter === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`relative shrink-0 rounded-md px-4 py-2 text-[12px] font-medium transition sm:px-5 sm:py-2.5 sm:text-[13px] ${
                active
                  ? 'text-[var(--color-ink)]'
                  : 'border border-[var(--color-line)] bg-white text-[var(--color-muted)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cert-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-md bg-[var(--color-royal)]/8 ring-1 ring-[var(--color-royal)]/25"
                />
              )}
              <span className="relative">
                {key}
                <span className="ml-2 font-mono text-[11px] text-[var(--color-ink)]">
                  {counts[key]}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((cert) => (
            <motion.div
              key={cert.title + cert.issuer}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <div className="glass relative flex h-full flex-col overflow-hidden rounded-xl">
                {cert.image && (
                  <a
                    href={`${BASE}${cert.image}`}
                    target="_blank"
                    rel="noreferrer"
                    title={`Open ${cert.title} certificate full size`}
                    className="group/img relative block overflow-hidden border-b border-[var(--color-line)] bg-white"
                  >
                    <img
                      src={`${BASE}${cert.image}`}
                      alt={`${cert.title} certificate`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-contain p-3"
                    />
                    <span className="absolute right-3 bottom-2.5 rounded-md bg-[var(--color-ink)]/85 px-3 py-1 font-mono text-[10px] tracking-wide text-white opacity-0 transition-opacity duration-300 group-hover/img:opacity-100">
                      View full size &#8599;
                    </span>
                  </a>
                )}

                <div className="flex flex-1 flex-col p-4 sm:p-6">
                  <div className="flex items-start gap-3 sm:gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-paper)] sm:h-12 sm:w-12">
                      {cert.logo ? (
                        <img
                          src={cert.logo}
                          alt={`${cert.issuer} logo`}
                          className="h-9 w-9 object-contain"
                          loading="lazy"
                        />
                      ) : (
                        <SealIcon color={ROYAL} />
                      )}
                    </div>

                    <div className="min-w-0">
                      <h3 className="heading-sm text-lg leading-snug sm:text-xl">
                        {cert.title}
                      </h3>
                      <p className="mt-1.5 text-sm font-medium text-[var(--color-ink)]">
                        {cert.issuer}
                        {cert.platform && (
                          <span className="text-[var(--color-ink-soft)]">
                            {' '}
                            {'\u00B7'} {cert.platform}
                          </span>
                        )}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium tracking-[0.12em] text-[var(--color-royal)] uppercase">
                        Issued {cert.issued}
                      </p>
                    </div>
                  </div>

                  <p className="mt-4 text-[15px] leading-relaxed text-[var(--color-ink-soft)]">
                    {cert.note}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                    {cert.credentialId ? (
                      <span
                        title={cert.credentialId}
                        className="max-w-[min(100%,14rem)] truncate rounded-md border border-[var(--color-line)] bg-white px-2.5 py-1.5 font-mono text-[10px] text-[var(--color-muted)] sm:max-w-[16rem]"
                      >
                        ID {cert.credentialId}
                      </span>
                    ) : (
                      <span />
                    )}

                    <a
                      href={cert.credentialUrl || `${BASE}${cert.image}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-royal)] underline-offset-4 hover:underline"
                    >
                      {cert.credentialUrl ? 'Show credential' : 'View certificate'}
                      <span aria-hidden>&rarr;</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </Section>
  )
}
