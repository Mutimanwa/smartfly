import { useState } from 'react'
import { useNavigate, Link, useLocation } from 'react-router-dom'
import { Mail, Lock, AlertCircle } from 'lucide-react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/auth'
import { api } from '../../services/api'

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (event) => {
    const { id, value } = event.target
    setForm((prev) => ({ ...prev, [id]: value }))
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isLoading) return

    const nextErrors = {}
    if (!form.email) nextErrors.email = "L'adresse email est requise."
    if (!form.password) nextErrors.password = 'Le mot de passe est requis.'
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    try {
      setIsLoading(true)
      setErrors({})
      const response = await api.post('/auth/login', form)
      login(response.token, response.user)

      const fallback = response.user?.role === 'admin' ? '/admin/dashboard' : '/client/dashboard'
      const redirectTo = location.state?.from?.pathname || fallback
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setErrors({ form: err?.message || 'Identifiants incorrects ou serveur injoignable.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="w-full max-w-md animate-fade-in">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Bon retour</h2>
        <p className="text-slate-400 text-sm font-medium">
          Planifiez votre prochaine aventure en un clic.
        </p>
      </div>

      {errors.form && (
        <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold mb-5 animate-shake">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>{errors.form}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="Adresse email"
          id="email"
          type="email"
          icon={Mail}
          placeholder="vous@exemple.com"
          value={form.email}
          disabled={isLoading}
          onChange={handleChange}
          error={errors.email}
        />

        <Input
          label="Mot de passe"
          id="password"
          type="password"
          icon={Lock}
          placeholder="••••••••••••"
          value={form.password}
          disabled={isLoading}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit" loading={isLoading} size="lg" className="w-full mt-2">
          {isLoading ? 'Connexion en cours...' : 'Se connecter'}
        </Button>
      </form>

      <div className="mt-6 bg-slate-50 border border-slate-100 rounded-xl p-4 text-[11px] font-semibold text-slate-500 space-y-1">
        <p className="text-slate-700 font-bold">Comptes de démonstration</p>
        <p>Admin : admin@smartfly.com / password123</p>
        <p>Client : client@smartfly.com / password123</p>
      </div>

      <p className="text-center text-xs font-semibold text-slate-500 mt-8">
        Nouveau sur SmartFly ?{' '}
        <Link to="/auth/register" className="text-brand hover:underline">
          Créer un compte gratuitement
        </Link>
      </p>
    </div>
  )
}
