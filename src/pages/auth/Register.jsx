import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { AlertCircle, CircleCheck, Mail, Lock, User } from 'lucide-react'
import Input from '../../components/ui/Input'
import Button from '../../components/ui/Button'
import { api } from '../../services/api'

const INITIAL_FORM = {
  name: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeTerms: false,
}

export default function Register() {
  const navigate = useNavigate()
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleChange = (event) => {
    const { id, value, type, checked } = event.target
    setFormData((prev) => ({ ...prev, [id]: type === 'checkbox' ? checked : value }))
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isLoading || isSuccess) return

    const nextErrors = {}
    if (!formData.name.trim()) nextErrors.name = 'Le nom complet est requis.'
    if (!formData.email.trim()) nextErrors.email = "L'adresse email est requise."
    if (formData.password.length < 6) {
      nextErrors.password = 'Le mot de passe doit contenir au moins 6 caractères.'
    }
    if (formData.password !== formData.confirmPassword) {
      nextErrors.confirmPassword = 'Les mots de passe ne correspondent pas.'
    }
    if (!formData.agreeTerms) {
      nextErrors.agreeTerms = "Vous devez accepter les conditions d'utilisation."
    }
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors)
      return
    }

    try {
      setIsLoading(true)
      setErrors({})
      await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })
      setIsSuccess(true)
      setTimeout(() => navigate('/auth/login'), 2000)
    } catch (err) {
      setErrors({ form: err?.message || "Une erreur est survenue lors de l'inscription." })
    } finally {
      setIsLoading(false)
    }
  }

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center text-center py-10 px-6 bg-emerald-50/40 border border-emerald-100 rounded-2xl animate-scale-up">
        <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-5">
          <CircleCheck className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-black text-emerald-950 mb-2 tracking-tight">
          Compte créé avec succès
        </h2>
        <p className="text-slate-500 text-xs font-semibold max-w-xs leading-relaxed">
          Bienvenue à bord, {formData.name}. Redirection vers la page de connexion...
        </p>
      </div>
    )
  }

  return (
    <div className="w-full max-w-md animate-fade-in">
      <div className="mb-6">
        <h2 className="text-3xl font-black text-slate-900 tracking-tight mb-2">Créer un compte</h2>
        <p className="text-slate-400 text-sm font-medium">
          Rejoignez SmartFly et commencez à voyager avec style.
        </p>
      </div>

      {errors.form && (
        <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold mb-4 animate-shake">
          <AlertCircle className="w-4 h-4 shrink-0 text-rose-500" />
          <span>{errors.form}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Nom complet"
          id="name"
          type="text"
          icon={User}
          placeholder="Julien Lahaye"
          value={formData.name}
          disabled={isLoading}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          label="Adresse email"
          id="email"
          type="email"
          icon={Mail}
          placeholder="vous@exemple.com"
          value={formData.email}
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
          value={formData.password}
          disabled={isLoading}
          onChange={handleChange}
          error={errors.password}
        />

        <Input
          label="Confirmer le mot de passe"
          id="confirmPassword"
          type="password"
          icon={Lock}
          placeholder="••••••••••••"
          value={formData.confirmPassword}
          disabled={isLoading}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div className="flex flex-col gap-1 mt-1">
          <label className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              id="agreeTerms"
              checked={formData.agreeTerms}
              disabled={isLoading}
              onChange={handleChange}
              className="w-4 h-4 rounded border-slate-300 accent-brand shrink-0 mt-0.5"
            />
            <span className={errors.agreeTerms ? 'text-rose-600 font-bold' : ''}>
              J'accepte les{' '}
              <span className="text-brand font-bold">conditions d'utilisation</span> et la{' '}
              <span className="text-brand font-bold">politique de confidentialité</span>.
            </span>
          </label>
          {errors.agreeTerms && (
            <span className="text-[11px] font-bold text-rose-600 mt-1 pl-6">
              {errors.agreeTerms}
            </span>
          )}
        </div>

        <Button type="submit" loading={isLoading} size="lg" className="w-full mt-2">
          {isLoading ? "Création de l'espace..." : 'Créer mon compte'}
        </Button>
      </form>

      <p className="text-center text-xs font-semibold text-slate-500 mt-6">
        Vous possédez déjà un compte ?{' '}
        <Link to="/auth/login" className="text-brand hover:underline font-bold">
          Se connecter
        </Link>
      </p>
    </div>
  )
}
