import { useMemo } from 'react'

const STAR_TINTS = ['#ffffff', '#ffffff', '#dbeafe', '#f3e8ff', '#fef3c7']

export default function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 110 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: Math.random() * 1.8 + 0.8,
        tint: STAR_TINTS[Math.floor(Math.random() * STAR_TINTS.length)],
        duration: `${(Math.random() * 4 + 2.2).toFixed(2)}s`,
        delay: `${(Math.random() * 6).toFixed(2)}s`,
        min: (Math.random() * 0.25 + 0.12).toFixed(2),
      })),
    []
  )

  const meteors = useMemo(
    () =>
      Array.from({ length: 4 }, (_, i) => ({
        id: i,
        top: `${Math.random() * 45 + 4}%`,
        left: `${Math.random() * 55 + 40}%`,
        angle: `${-(Math.random() * 14 + 28).toFixed(0)}deg`,
        duration: `${(Math.random() * 6 + 9).toFixed(1)}s`,
        delay: `${(i * 3.7 + Math.random() * 2).toFixed(1)}s`,
      })),
    []
  )

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star-dot"
          style={{
            left: star.left,
            top: star.top,
            width: `${star.size}px`,
            height: `${star.size}px`,
            background: star.tint,
            '--star-duration': star.duration,
            '--star-delay': star.delay,
            '--star-min': star.min,
          }}
        />
      ))}

      {meteors.map((meteor) => (
        <span
          key={meteor.id}
          className="shooting-star"
          style={{
            top: meteor.top,
            left: meteor.left,
            '--shoot-angle': meteor.angle,
            '--shoot-duration': meteor.duration,
            '--shoot-delay': meteor.delay,
          }}
        />
      ))}
    </div>
  )
}
