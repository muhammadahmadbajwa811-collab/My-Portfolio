import { useEffect, useState } from 'react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop
      setVisible(y > 280)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
      className="group fixed right-4 bottom-5 z-[80] grid h-12 w-12 place-items-center rounded-full border-2 border-[var(--color-gold)] bg-[var(--color-navy)] text-white shadow-[0_8px_24px_rgba(0,26,51,0.35)] transition duration-300 hover:-translate-y-1 hover:bg-[var(--color-navy-deep)] hover:shadow-[0_12px_28px_rgba(0,26,51,0.45)] sm:right-6 sm:bottom-7"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-5 w-5 fill-none stroke-current stroke-[2.25] transition duration-300 group-hover:-translate-y-0.5"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 19V7m0 0-5 5m5-5 5 5"
        />
        <path strokeLinecap="round" d="M6 5h12" />
      </svg>
    </button>
  )
}
