import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Section, { SectionHeading } from './ui/Section'
import TiltCard from './ui/TiltCard'
import { certificationFilters, certifications } from '../data/profile'

const BASE = import.meta.env.BASE_URL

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
        eyebrow="Orbit 05 &middot; Credentials"
        title={
          <>
            Licenses &amp; <span className="text-gradient">certifications</span>
          </>
        }
        subtitle="17 licenses and certifications from Google, LinkedIn Learning and DigiSkills.pk, plus internship credentials and certificates from bootcamps, masterclasses and competitions — each shown with its original certificate. Click any certificate to view it full size."
      />

      <div className="mb-10 flex flex-wrap gap-2.5">
        {certificationFilters.map((key) => {
          const active = filter === key
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`relative rounded-full px-5 py-2.5 text-[13px] font-medium transition ${
                active
                  ? 'text-white'
                  : 'border border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/20 hover:text-slate-100'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cert-filter-pill"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-500/30 to-fuchsia-500/30 ring-1 ring-white/20"
                />
              )}
              <span className="relative">
                {key}
                <span
                  className={`ml-2 font-mono text-[11px] ${active ? 'text-fuchsia-200' : 'text-slate-600'}`}
                >
                  {counts[key]}
                </span>
              </span>
            </button>
          )
        })}
      </div>

      <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((cert) => (
            <motion.div
              key={cert.title + cert.issuer}
              layout
              initial={{ opacity: 0, y: 34, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="h-full"
            >
              <TiltCard glow={cert.accent} intensity={7} className="h-full">
                <div className="glass relative flex h-full flex-col overflow-hidden rounded-3xl">
                  <div
                    className="absolute inset-x-0 top-0 z-10 h-px"
                    style={{
                      background: `linear-gradient(90deg, transparent, ${cert.accent}, transparent)`,
                    }}
                  />

                  {cert.image && (
                    <a
                      href={`${BASE}${cert.image}`}
                      target="_blank"
                      rel="noreferrer"
                      title={`Open ${cert.title} certificate full size`}
                      className="group/img relative block overflow-hidden border-b border-white/10 bg-white/[0.03]"
                    >
                      <img
                        src={`${BASE}${cert.image}`}
                        alt={`${cert.title} certificate`}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-contain p-3 transition-transform duration-500 group-hover/img:scale-[1.04]"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/img:opacity-100" />
                      <span className="absolute right-3 bottom-2.5 rounded-full bg-black/70 px-3 py-1 font-mono text-[10px] tracking-wide text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover/img:opacity-100">
                        View full size &#8599;
                      </span>
                    </a>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start gap-4">
                      <div
                        className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-xl border"
                        style={{
                          borderColor: `${cert.accent}33`,
                          background: cert.logo ? '#ffffff' : `${cert.accent}10`,
                        }}
                      >
                        {cert.logo ? (
                          <img
                            src={cert.logo}
                            alt={`${cert.issuer} logo`}
                            className="h-9 w-9 object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <SealIcon color={cert.accent} />
                        )}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-[15px] leading-snug font-bold text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-[13px]" style={{ color: cert.accent }}>
                          {cert.issuer}
                          {cert.platform && (
                            <span className="text-slate-500"> &middot; {cert.platform}</span>
                          )}
                        </p>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-slate-500 uppercase">
                          Issued {cert.issued}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-[13px] leading-relaxed text-slate-400">{cert.note}</p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
                      {cert.credentialId ? (
                        <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 font-mono text-[10px] text-slate-400">
                          ID {cert.credentialId}
                        </span>
                      ) : (
                        <span />
                      )}

                      <a
                        href={cert.credentialUrl || `${BASE}${cert.image}`}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-[13px] font-semibold transition hover:gap-3"
                        style={{ color: cert.accent }}
                      >
                        {cert.credentialUrl ? 'Show credential' : 'View certificate'}
                        <span aria-hidden>&rarr;</span>
                      </a>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </Section>
  )
}
