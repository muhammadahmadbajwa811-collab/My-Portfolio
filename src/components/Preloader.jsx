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
          exit={{ opacity: 0, filter: 'blur(14px)' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-black"
        >
          <div className="w-64 text-center">
            <div className="relative mx-auto grid h-24 w-24 place-items-center">
              <span className="absolute inset-0 animate-spin rounded-full border border-transparent border-t-sky-400 border-r-violet-500 [animation-duration:1.4s]" />
              <span className="absolute inset-3 animate-spin rounded-full border border-transparent border-b-fuchsia-400 border-l-amber-300 [animation-direction:reverse] [animation-duration:2s]" />
              <span className="font-mono text-lg font-bold text-white">{profile.initials}</span>
            </div>

            <div className="mt-8 h-[3px] w-full overflow-hidden rounded-full bg-white/8">
              <motion.div
                animate={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut', duration: 0.35 }}
                className="h-full rounded-full bg-gradient-to-r from-sky-400 via-violet-500 to-fuchsia-400"
              />
            </div>

            <p className="mt-4 font-mono text-[11px] tracking-[0.28em] text-slate-500 uppercase">
              Entering orbit {'\u00B7'} {Math.round(progress)}%
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
