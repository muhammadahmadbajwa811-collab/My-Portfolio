import { Link, useNavigate, useLocation } from 'react-router-dom'

/**
 * Route links use React Router. Section links scroll on the home page
 * (works with HashRouter, which cannot use a second URL hash).
 */
export default function NavLinkItem({ link, className, onClick, children }) {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  if (link.type === 'route') {
    return (
      <Link to={link.to} className={className} onClick={onClick}>
        {children}
      </Link>
    )
  }

  const handleClick = (event) => {
    event.preventDefault()
    onClick?.()

    if (link.id === 'home') {
      if (pathname !== '/') navigate('/')
      else window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    if (pathname === '/') {
      document.getElementById(link.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }

    navigate('/', { state: { scrollTo: link.id } })
  }

  return (
    <a href={`/#${link.id}`} className={className} onClick={handleClick}>
      {children}
    </a>
  )
}
