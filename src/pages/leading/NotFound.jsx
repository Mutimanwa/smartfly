import { Link } from 'react-router-dom'
import { Compass, ShieldAlert } from 'lucide-react'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/auth'

export default function NotFound({ variant = 'notfound' }) {
  const { user } = useAuth()
  const isUnauthorized = variant === 'unauthorized'
  const Icon = isUnauthorized ? ShieldAlert : Compass
  const home = !user ? '/' : user.role === 'admin' ? '/admin/dashboard' : '/client/dashboard'

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-brand-light text-brand rounded-2xl flex items-center justify-center mx-auto mb-6">
          <Icon className="w-7 h-7" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight mb-2">
          {isUnauthorized ? 'Accès non autorisé' : 'Page introuvable'}
        </h1>
        <p className="text-sm font-semibold text-slate-400 mb-8">
          {isUnauthorized
            ? "Votre rôle ne permet pas d'accéder à cette section."
            : "La page que vous cherchez n'existe pas ou a été déplacée."}
        </p>
        <Link to={home}>
          <Button variant="brand">Retour à l'accueil</Button>
        </Link>
      </div>
    </div>
  )
}
