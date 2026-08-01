import { motion } from 'framer-motion'

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl sm:mb-12 md:mb-14 lg:max-w-4xl"
    >
      <span className="glass inline-flex max-w-full items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] text-fuchsia-200 uppercase sm:px-4 sm:text-[11px] sm:tracking-[0.22em]">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-fuchsia-300 shadow-[0_0_10px_2px_rgba(240,171,252,0.9)]" />
        <span className="truncate">{eyebrow}</span>
      </span>
      <h2 className="mt-4 text-[1.75rem] leading-[1.15] font-bold tracking-tight break-words sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-slate-400 sm:mt-5 sm:text-base md:max-w-3xl md:text-lg">
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default function Section({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`site-shell relative z-10 scroll-mt-20 py-16 sm:scroll-mt-24 sm:py-20 md:py-28 lg:py-32 ${className}`}
    >
      {children}
    </section>
  )
}
