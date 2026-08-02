/** Lightweight architectural atmosphere — replaces the old starfield. */
export default function Atmosphere() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[var(--color-paper)]" />
      <div className="atmosphere-veil absolute inset-0" />
      <div className="atmosphere-grid opacity-80" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--color-paper)] to-transparent" />
    </div>
  )
}
