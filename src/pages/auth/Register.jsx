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
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  /**
   * Gère la soumission du formulaire d'inscription
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading || isSuccess) return;

    const newErrors = {};

    // Validations locales rigoureuses
    if (!formData.name.trim()) newErrors.name = "Le nom complet est requis.";
    if (!formData.email.trim()) newErrors.email = "L'adresse email est requise.";
    if (formData.password.length < 6) newErrors.password = "Le mot de passe doit contenir au moins 6 caractères.";
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Les mots de passe ne correspondent pas.";
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "Vous devez accepter les conditions d'utilisation pour continuer.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsLoading(true);
      setErrors({});

      // Import dynamique du service API
      const { api } = await import('../../services/api.js');

      // Appel vers l'endpoint d'inscription
      await api.post('/auth/register', {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });

      // Déclenchement de l'interface de succès élégante
      setIsSuccess(true);

      // Redirection après lecture du message de bienvenue
      setTimeout(() => {
        navigate('/auth/login');
      }, 2500);

    } catch (err) {
      setErrors({ form: err?.message || "Une erreur est survenue lors de l'inscription." });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      {isSuccess ? (
        /* Écran Succès Immersif */
        <div className="flex flex-col items-center text-center py-10 px-6 bg-emerald-50/40 border border-emerald-100 rounded-2xl animate-scale-up shadow-sm">
          <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-5 animate-bounce">
            <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h2 className="text-2xl font-black text-emerald-950 mb-2 tracking-tight">
            Compte créé avec succès !
          </h2>
          <p className="text-slate-500 text-xs font-semibold max-w-xs leading-relaxed">
            Bienvenue à bord de SmartFly, {formData.name}. Vous allez être redirigé vers l'écran de connexion...
          </p>
        </div>
      ) : (
        /* Formulaire Principal */
        <>
          {/* En-tête */}
          <div className="mb-6">
            <h2 className="text-3xl font-black text-indigo-950 tracking-tight mb-2">
              Créer un compte
            </h2>
            <p className="text-slate-400 text-sm font-medium">
              Rejoignez SmartFly et commencez à voyager avec style.
            </p>
          </div>

          {/* Bannière d'Erreur Globale */}
          {errors.form && (
            <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold mb-4 animate-fade-in">
              <svg className="w-4 h-4 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <span>{errors.form}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              label="Nom complet"
              id="name"
              type="text"
              placeholder="ex: Julien Lahaye"
              value={formData.name}
              disabled={isLoading}
              onChange={handleChange}
              error={errors.name}
            />

            <Input
              label="Adresse Email"
              id="email"
              type="email"
              placeholder="ex: julien.l@smartfly.com"
              value={formData.email}
              disabled={isLoading}
              onChange={handleChange}
              error={errors.email}
            />

            <Input
              label="Mot de passe"
              id="password"
              type="password"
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
              placeholder="••••••••••••"
              value={formData.confirmPassword}
              disabled={isLoading}
              onChange={handleChange}
              error={errors.confirmPassword}
            />

            {/* Case à cocher des CGU avec traitement d'erreur intégré */}
            <div className="flex flex-col gap-1 mt-1">
              <label className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  disabled={isLoading}
                  onChange={handleChange}
                  className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 accent-indigo-600 shrink-0 mt-0.5"
                />
                <span className={errors.agreeTerms ? "text-rose-600 font-bold transition-colors" : ""}>
                  J'accepte les{' '}
                  <a href="#" className="text-indigo-600 hover:underline">Conditions d'utilisation</a>
                  {' '}et la{' '}
                  <a href="#" className="text-indigo-600 hover:underline">Politique de confidentialité</a>.
                </span>
              </label>
              {errors.agreeTerms && (
                <span className="text-[11px] font-bold text-rose-600 mt-1 pl-6 animate-fade-in">
                  {errors.agreeTerms}
                </span>
              )}
            </div>

            {/* Bouton de validation dynamique */}
            <Button
              type="submit"
              variant={isLoading ? "ghost" : "brand"}
              disabled={isLoading}
              className="w-full font-bold mt-2 shadow-lg shadow-indigo-600/10 flex items-center justify-center h-12"
            >
              {isLoading ? (
                <div className="flex items-center gap-2 text-indigo-600 font-medium">
                  <svg className="animate-spin h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Création de l'espace...
                </div>
              ) : (
                "Créer mon compte"
              )}
            </Button>
          </form>

          {/* Séparateur alternatif */}
          <div className="flex items-center my-5">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="px-3 text-[10px] font-black text-slate-300 tracking-widest uppercase">Déjà inscrit</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          {/* Retour à la connexion */}
          <p className="text-center text-xs font-semibold text-slate-500">
            Vous possédez déjà un compte ?{' '}
            <Link to="/auth/login" className="text-indigo-600 hover:underline font-bold">
              Se connecter
            </Link>
          </p>
        </>
      )}
    </div>
  );
}