import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'

export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((value) => {
        if (value >= 100) return 100
        return Math.min(100, value + Math.random() * 16 + 6)
      })
    }, 110)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (progress < 100) return
    const timeout = setTimeout(() => setDone(true), 420)
    return () => clearTimeout(timeout)
  }, [progress])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--color-paper)]"
        >
          <div className="w-64 text-center">
            <div className="font-display mx-auto grid h-20 w-20 place-items-center rounded-xl border border-[var(--color-ink)] bg-[var(--color-ink)] text-xl font-bold text-white">
              {profile.initials}
            </div>

            <div className="mt-8 h-[3px] w-full overflow-hidden rounded-full bg-[var(--color-line)]">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.35 }}
                className="h-full rounded-full bg-[var(--color-royal)]"
              />
            </div>

            <p className="mt-4 font-mono text-[11px] tracking-[0.22em] text-[var(--color-muted)] uppercase">
              Preparing portfolio {'\u00B7'} {Math.round(progress)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
