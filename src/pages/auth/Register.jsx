import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
    // On efface l'erreur dès que l'utilisateur modifie le champ
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  /**
   * Gère la soumission du formulaire d'inscription
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validations locales
    if (!formData.name.trim()) newErrors.name = "Le nom complet est requis.";
    if (!formData.email.trim()) newErrors.email = "L'adresse email est requise.";
    if (formData.password.length < 6) newErrors.password = "Le mot de passe doit contenir au moins 6 caractères.";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas.";
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "Vous devez accepter les conditions d'utilisation.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      // Import dynamique du service API
      const { api } = await import('../../services/api.js')

      // Appel vers l'endpoint d'inscription
      await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      })

      // Redirection vers la page de connexion après succès
      navigate('/auth/login')
    } catch (err) {
      // Affichage de l'erreur retournée par l'API
      setErrors({ form: err?.message || "Inscription impossible." })
    }
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      {/* En-tête */}
      <div className="mb-6">
        <h2 className="text-3xl font-black text-navy tracking-tight mb-2">
          Créer un compte
        </h2>
        <p className="text-slate-400 text-sm font-medium">
          Rejoignez SmartFly et commencez à voyager avec style.
        </p>
      </div>

      {/* Formulaire d'inscription */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <Input
          label="Nom complet"
          id="name"
          type="text"
          placeholder="ex: Julien Lahaye"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          label="Adresse Email"
          id="email"
          type="email"
          placeholder="ex: julien.l@smartfly.com"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
        />

        <Input
          label="Mot de passe"
          id="password"
          type="password"
          placeholder="••••••••••••"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Input
          label="Confirmer le mot de passe"
          id="confirmPassword"
          type="password"
          placeholder="••••••••••••"
          value={formData.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        {/* Case à cocher des CGU */}
        <div className="flex flex-col gap-1 mt-1">
          <label className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 cursor-pointer select-none">
            <input
              type="checkbox"
              id="agreeTerms"
              checked={formData.agreeTerms}
              onChange={handleChange}
              className="w-4 h-4 rounded border-slate-300 text-brand focus:ring-brand/20 accent-brand shrink-0 mt-0.5"
            />
            <span>
              J'accepte les{' '}
              <a href="#" className="text-brand hover:underline">Conditions d'utilisation</a>
              {' '}et la{' '}
              <a href="#" className="text-brand hover:underline">Politique de confidentialité</a>.
            </span>
          </label>
          {errors.agreeTerms && (
            <span className="text-xs font-medium text-status-danger mt-1">{errors.agreeTerms}</span>
          )}
        </div>

        {/* Bouton de validation */}
        <Button
          type="submit"
          variant="brand"
          size="lg"
          className="w-full font-bold mt-2 shadow-lg shadow-gold/20"
        >
          Créer mon compte
        </Button>
      </form>

      {/* Séparateur */}
      <div className="flex items-center my-5">
        <div className="flex-1 h-px bg-slate-100" />
        <span className="px-4 text-xs font-bold text-slate-400 tracking-wider uppercase">ou</span>
        <div className="flex-1 h-px bg-slate-100" />
      </div>

      {/* Connexions Sociales */}
      <div className="grid grid-cols-2 gap-4 mb-5">
        <button
          type="button"
          className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white hover:bg-slate-50 py-3 rounded-xl text-xs font-bold text-slate-700 transition-colors duration-200 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.76 5.76 0 0 1 8.2 12.76a5.76 5.76 0 0 1 5.79-5.76c1.474 0 2.85.54 3.92 1.492l3.07-3.07A9.92 9.92 0 0 0 13.99 2 9.96 9.96 0 0 0 4 12a9.96 9.96 0 0 0 9.99 10c5.78 0 10.01-4.06 10.01-10 0-.68-.06-1.33-.16-1.715H12.24Z" />
          </svg>
          Google
        </button>
        <button
          type="button"
          className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white hover:bg-slate-50 py-3 rounded-xl text-xs font-bold text-slate-700 transition-colors duration-200 cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39Z" />
          </svg>
          Apple
        </button>
      </div>

      {/* Redirection Login */}
      <p className="text-center text-sm font-semibold text-slate-500 mt-6">
        Déjà inscrit ?{' '}
        <Link to="/auth/login" className="text-brand hover:underline">
          Se connecter
        </Link>
      </p>
    </div>
  );
}