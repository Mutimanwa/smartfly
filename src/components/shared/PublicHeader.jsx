import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Plane } from 'lucide-react'
import Button from '../ui/Button'
import { useAuth } from '../../context/auth'
import { PUBLIC_LINKS } from '../../lib/publicLinks'

/**
 * En-tête commun aux pages publiques (accueil, destinations, offres, à propos).
 * Posé en haut de page comme dans les maquettes, avec un état de navigation actif.
 */
export default function PublicHeader({ links = PUBLIC_LINKS, solid = false }) {
  const { user } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()

  // « Services » renvoie vers la section de l'accueil : on rentre à la maison
  // puis on défile, sinon l'ancre est ignorée depuis une autre page.
  const goToSection = (event, link) => {
    event.preventDefault()
    if (location.pathname === link.to) {
      document.getElementById(link.hash)?.scrollIntoView({ behavior: 'smooth' })
    } else {
      navigate(link.to)
      requestAnimationFrame(() => {
        setTimeout(() => document.getElementById(link.hash)?.scrollIntoView({ behavior: 'smooth' }), 120)
      })
    }
  }
  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/client/dashboard'

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 flex items-center justify-between gap-4 px-6 sm:px-10 py-4 backdrop-blur border-b transition-colors ${
        solid ? 'bg-white/95 border-slate-200' : 'bg-[#232FA8]/95 border-white/10'
      }`}
    >
      <Link
        to="/"
        className={`flex items-center gap-2 ${solid ? 'text-brand' : 'text-white'}`}
        aria-label="SmartFly, retour à l’accueil"
      >
        <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white">
          <Plane className="w-4 h-4" />
        </div>
        <span className="text-lg font-black tracking-tight">
          Smart<span className="text-white/80">Fly</span>
        </span>
      </Link>

      <div
        className={`hidden md:flex gap-7 text-sm font-medium ${
          solid ? 'text-slate-500' : 'text-white/70'
        }`}
      >
        {links.map((link) => {
          const isActive = !link.hash && location.pathname === link.to
          const className = `transition-colors ${
            isActive
              ? 'text-white/80 font-semibold'
              : solid
                ? 'hover:text-brand'
                : 'hover:text-white'
          }`

          return link.hash ? (
            <a
              key={link.label}
              href={`#${link.hash}`}
              className={className}
              onClick={(event) => goToSection(event, link)}
            >
              {link.label}
            </a>
          ) : (
            <Link key={link.label} to={link.to} className={className}>
              {link.label}
            </Link>
          )
        })}
      </div>

      {user ? (
        <Link to={dashboardPath}>
          <Button variant="brand" size="sm" className="px-5">
            Mon espace
          </Button>
        </Link>
      ) : (
        <div className="flex items-center gap-2">
          <Link to="/auth/login" className="hidden sm:block">
            <Button
              variant="ghost"
              size="sm"
              className={solid ? 'text-slate-600' : 'text-white hover:bg-white/10'}
            >
              Connexion
            </Button>
          </Link>
          <Link to="/auth/register">
            <Button variant="brand" size="sm" className="px-5">
              S'inscrire
            </Button>
          </Link>
        </div>
      )}
    </nav>
  )
}
