import { Link } from 'react-router-dom'
import Projects from '../components/Projects'

export default function ProjectsPage() {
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
      <Projects />
    </div>
  )
}
