import { motion } from 'framer-motion'

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 34 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-14 max-w-3xl"
    >
      <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 font-mono text-[11px] tracking-[0.22em] text-fuchsia-200 uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_10px_2px_rgba(240,171,252,0.9)]" />
        {eyebrow}
      </span>
      <h2 className="mt-5 text-4xl leading-[1.1] font-bold tracking-tight sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-slate-400 sm:text-lg">{subtitle}</p>
      )}
    </motion.div>
  )
}

export default function Section({ id, children, className = '' }) {
  return (
    <section
      id={id}
      className={`relative z-10 mx-auto w-full max-w-7xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32 ${className}`}
    >
      {children}
    </section>
  )
}
