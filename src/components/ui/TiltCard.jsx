/** Plain card wrapper — no tilt, glow, or spotlight. */
export default function TiltCard({ children, className = '' }) {
  return <div className={`relative ${className}`}>{children}</div>
}
