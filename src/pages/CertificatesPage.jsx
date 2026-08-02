import { Link } from 'react-router-dom'
import Certifications from '../components/Certifications'

export default function CertificatesPage() {
  return (
    <div className="pt-20 sm:pt-24">
      <div className="site-shell pb-2 pt-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[var(--color-muted)] uppercase transition underline-offset-4 hover:underline"
        >
          <span aria-hidden>&larr;</span> Back to home
        </Link>
      </div>
      <Certifications />
    </div>
  )
}
