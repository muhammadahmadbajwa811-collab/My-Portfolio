import { useEffect, useState } from 'react'

/**
 * Returns a quality tier for 3D / effects:
 * - low: phones / reduced-motion / weak hardware
 * - medium: tablets / mid hardware
 * - high: desktops
 */
function detectTier() {
  if (typeof window === 'undefined') return 'medium'

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const narrow = window.matchMedia('(max-width: 767px)').matches
  const tablet = window.matchMedia('(max-width: 1023px)').matches
  const cores = navigator.hardwareConcurrency || 4
  const memory = navigator.deviceMemory
  const saveData = navigator.connection?.saveData
  const slowNet =
    navigator.connection?.effectiveType === '2g' ||
    navigator.connection?.effectiveType === 'slow-2g'

  // Phones and constrained sessions skip the heavy WebGL background entirely
  if (reduce || narrow || saveData || slowNet || (memory != null && memory <= 4)) {
    return 'low'
  }
  // Tablets / mid hardware get a lighter scene
  if (tablet || cores <= 6 || (memory != null && memory <= 8)) {
    return 'medium'
  }
  return 'high'
}

export default function usePerformance() {
  const [tier, setTier] = useState(detectTier)

  useEffect(() => {
    const compute = () => setTier(detectTier())

    const mqNarrow = window.matchMedia('(max-width: 767px)')
    const mqTablet = window.matchMedia('(max-width: 1023px)')
    const mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => compute()

    mqNarrow.addEventListener('change', onChange)
    mqTablet.addEventListener('change', onChange)
    mqReduce.addEventListener('change', onChange)
    window.addEventListener('resize', onChange)

    return () => {
      mqNarrow.removeEventListener('change', onChange)
      mqTablet.removeEventListener('change', onChange)
      mqReduce.removeEventListener('change', onChange)
      window.removeEventListener('resize', onChange)
    }
  }, [])

  return tier
}

export function useInViewOnce(ref, { rootMargin = '120px', threshold = 0.05 } = {}) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || visible) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { rootMargin, threshold }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, visible, rootMargin, threshold])

  return visible
}

export function usePageVisible() {
  const [visible, setVisible] = useState(
    typeof document === 'undefined' ? true : document.visibilityState === 'visible'
  )

  useEffect(() => {
    const onChange = () => setVisible(document.visibilityState === 'visible')
    document.addEventListener('visibilitychange', onChange)
    return () => document.removeEventListener('visibilitychange', onChange)
  }, [])

  return visible
}
