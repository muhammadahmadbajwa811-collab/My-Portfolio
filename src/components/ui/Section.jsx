import { motion } from 'framer-motion'

export function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mb-10 max-w-3xl sm:mb-12 md:mb-14 lg:max-w-4xl"
    >
      <span className="eyebrow">
        <span className="eyebrow-dot" />
        <span className="truncate">{eyebrow}</span>
      </span>
      <h2 className="heading-xl mt-5 text-[2.1rem] break-words sm:mt-6 sm:text-4xl md:text-5xl lg:text-[3.55rem]">
        {title}
      </h2>
      <span className="gold-rule" aria-hidden />
      {subtitle && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-soft)] sm:mt-5 sm:text-lg md:max-w-3xl md:text-xl">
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
