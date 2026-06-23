import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  /**
   * Gère la soumission du formulaire de connexion
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLoading) return;

    // Validation locale simple
    const newErrors = {};
    if (!email) newErrors.email = "L'adresse email est requise.";
    if (!password) newErrors.password = "Le mot de passe est requis.";
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    try {
      setIsLoading(true);
      setErrors({});

      // Import dynamique du service API
      const { api } = await import('../../services/api.js');
      
      // Appel vers l'endpoint de connexion
      const res = await api.post('/auth/login', { email, password });
      
      if (!res?.token) {
        setErrors({ form: 'Réponse API invalide. Jeton manquant.' });
        return;
      }

      // Stockage du token JWT dans le localStorage pour les appels futurs
      localStorage.setItem('token', res.token);

      // Décodage manuel du JWT pour récupérer le rôle de l'utilisateur
      const payloadPart = res.token.split('.')[1];
      const payloadJson = atob(payloadPart.replace(/-/g, '+').replace(/_/g, '/'));
      const payload = JSON.parse(decodeURIComponent(payloadJson.split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join('')));

      // Redirection selon le rôle après un très léger délai pour fluidité visuelle
      setTimeout(() => {
        if (payload?.role === 'admin') {
          navigate('/admin/dashboard');
        } else {
          navigate('/client/dashboard');
        }
      }, 400);

    } catch (err) {
      // Affichage de l'erreur retournée par l'API de manière élégante
      setErrors({ form: err?.message || "Identifiants incorrects ou serveur injoignable." });
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Feedback élégant pour les fonctionnalités de démo non implémentées
   */
  const handleSocialPlaceholder = (provider) => {
    setErrors({ form: `La connexion via ${provider} est en cours de déploiement et sera disponible très bientôt.` });
  };

  return (
    <div className="w-full max-w-md animate-fade-in">
      {/* En-tête du Formulaire */}
      <div className="mb-8">
        <h2 className="text-3xl font-black text-indigo-950 tracking-tight mb-2">
          Bon retour
        </h2>
        <p className="text-slate-400 text-sm font-medium">
          Planifiez votre prochaine aventure en un clic.
        </p>
      </div>

      {/* Bannière d'Erreur Globale Élégante */}
      {errors.form && (
        <div className="flex items-center gap-3 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold mb-5 animate-fade-in transition-all">
          <svg className="w-4 h-4 shrink-0 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          <span>{errors.form}</span>
        </div>
      )}

      {/* Formulaire Principal */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <Input
          label="Adresse Email"
          id="email"
          type="email"
          placeholder="ex: julien.l@smartfly.com"
          value={email}
          disabled={isLoading}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors({ ...errors, email: '' });
          }}
          error={errors.email}
        />

        <Input
          label="Mot de passe"
          id="password"
          type="password"
          placeholder="••••••••••••"
          value={password}
          disabled={isLoading}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors({ ...errors, password: '' });
          }}
          error={errors.password}
        />

        {/* Options secondaires */}
        <div className="flex items-center justify-between text-xs font-semibold mt-1">
          <label className="flex items-center gap-2 text-slate-600 cursor-pointer select-none">
            <input 
              type="checkbox" 
              disabled={isLoading}
              className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/20 accent-indigo-600" 
            /> 
            Se souvenir de moi
          </label>
          <a href="#" className="text-indigo-600 hover:underline transition-all"> 
            Mot de passe oublié ? 
          </a>
        </div>

        {/* Bouton de Soumission avec Loader intégré */}
        <Button 
          type="submit" 
          variant={isLoading ? "ghost" : "brand"}
          disabled={isLoading}
          className="w-full font-bold mt-2 shadow-lg shadow-indigo-600/10 flex items-center justify-center gap-2 relative h-12"
        >
          {isLoading ? (
            <div className="flex items-center gap-2 text-indigo-600 font-medium">
              <svg className="animate-spin h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Connexion en cours...
            </div>
          ) : (
            "Se connecter"
          )}
        </Button>
      </form>

      {/* Séparateur */}
      <div className="flex items-center my-6">
        <div className="flex-1 h-px bg-slate-100" />
        <span className="px-4 text-xs font-bold text-slate-400 tracking-wider uppercase">ou</span>
        <div className="flex-1 h-px bg-slate-100" />
      </div>

      {/* Réseaux Sociaux */}
      <div className="grid grid-cols-2 gap-3.5">
        <button 
          type="button" 
          onClick={() => handleSocialPlaceholder('Google')}
          className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white hover:bg-slate-50 py-3 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.114-5.136 4.114A5.76 5.76 0 0 1 8.2 12.76a5.76 5.76 0 0 1 5.79-5.76c1.474 0 2.85.54 3.92 1.492l3.07-3.07A9.92 9.92 0 0 0 13.99 2 9.96 9.96 0 0 0 4 12a9.96 9.96 0 0 0 9.99 10c5.78 0 10.01-4.06 10.01-10 0-.68-.06-1.33-.16-1.715H12.24Z"/>
          </svg>
          Google
        </button>
        <button 
          type="button" 
          onClick={() => handleSocialPlaceholder('Apple')}
          className="flex items-center justify-center gap-2.5 border border-slate-200 bg-white hover:bg-slate-50 py-3 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.57 2.95-1.39Z" />
          </svg>
          Apple
        </button>
      </div>

      {/* Lien d'inscription */}
      <p className="text-center text-xs font-semibold text-slate-500 mt-8">
        Nouveau sur SmartFly ?{' '}
        <Link to="/auth/register" className="text-indigo-600 hover:underline">
          Créer un compte gratuitement
        </Link>
      </p>
    </div>
  );
}