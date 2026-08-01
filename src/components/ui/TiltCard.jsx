import { useEffect, useRef, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion'

const SPRING = { stiffness: 220, damping: 22, mass: 0.6 }

export default function TiltCard({
  children,
  className = '',
  glow = '#22d3ee',
  intensity = 11,
  scale = 1.015,
}) {
  const ref = useRef(null)
  const [canTilt, setCanTilt] = useState(false)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const hovered = useMotionValue(0)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setCanTilt(fine && !reduce)
  }, [])

  const rotateX = useSpring(useTransform(py, [0, 1], [intensity, -intensity]), SPRING)
  const rotateY = useSpring(useTransform(px, [0, 1], [-intensity, intensity]), SPRING)
  const lift = useSpring(useTransform(hovered, [0, 1], [1, scale]), SPRING)

  const glowX = useTransform(px, (v) => `${v * 100}%`)
  const glowY = useTransform(py, (v) => `${v * 100}%`)
  const glowOpacity = useSpring(hovered, SPRING)
  const spotlight = useMotionTemplate`radial-gradient(340px circle at ${glowX} ${glowY}, ${glow}2e, transparent 72%)`

  function handleMove(event) {
    if (!canTilt) return
    const bounds = ref.current?.getBoundingClientRect()
    if (!bounds) return
    px.set((event.clientX - bounds.left) / bounds.width)
    py.set((event.clientY - bounds.top) / bounds.height)
  }

  function handleLeave() {
    px.set(0.5)
    py.set(0.5)
    hovered.set(0)
  }

  if (!canTilt) {
    return <div className={`group relative overflow-hidden rounded-3xl ${className}`}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => hovered.set(1)}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, scale: lift, transformStyle: 'preserve-3d', perspective: 1100 }}
      className={`group relative overflow-hidden rounded-3xl ${className}`}
    >
      <motion.div
        aria-hidden
        style={{ background: spotlight, opacity: glowOpacity }}
        className="pointer-events-none absolute inset-0 z-20"
      />
      <div style={{ transform: 'translateZ(38px)' }} className="relative z-10 h-full">
        {children}
      </div>
    </motion.div>
  )
}
