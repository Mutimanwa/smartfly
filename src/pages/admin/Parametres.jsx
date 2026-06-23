import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function Parametres() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [twoFA, setTwoFA] = useState(true);
  const [theme, setTheme] = useState('clair');

  /**
   * Chargement du profil utilisateur
   */
  useEffect(() => {
    let mounted = true;
    api.get('/auth/me')
      .then(data => {
        if (!mounted) return;
        setProfile(data);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err?.message || "Erreur lors du chargement du profil");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Chargement du profil...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  return (
    <div className="space-y-6 p-6 bg-slate-50/50 min-h-screen animate-fade-in pb-24 relative">

      {/* FIL D'ARIANE & EN-TÊTE */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
          <span>Dashboard</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-slate-600 font-bold">Profil</span>
        </div>
        <h1 className="text-2xl font-black text-slate-950 tracking-tight">Profil Administrateur</h1>
      </div>

      {/* DISPOSITION EN GRILLE PRINCIPALE */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">

        {/* COLONNE GAUCHE & CENTRALE (2/3) : INFORMATIONS ET SÉCURITÉ */}
        <div className="lg:col-span-2 space-y-6">

          {/* BLOC 1 : INFORMATIONS PERSONNELLES */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-6">
              <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <h2 className="text-sm font-black text-slate-900 tracking-tight">Informations Personnelles</h2>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
              {/* Zone Upload Photo */}
              <div className="flex flex-col items-center text-center space-y-2.5 min-w-[140px]">
                <div className="relative w-24 h-24 rounded-full border-4 border-indigo-50 shadow-inner bg-slate-100 overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
                    alt="Nelson Blessing"
                    className="w-full h-full object-cover"
                  />
                  <label className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity rounded-full">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </label>
                  <div className="absolute bottom-0 right-0 bg-indigo-600 p-1.5 rounded-full text-white border border-white shadow-xs">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    </svg>
                  </div>
                </div>
                <p className="text-[10px] font-semibold text-slate-400 max-w-[120px] leading-relaxed">Format JPG ou PNG. Max 2MB.</p>
              </div>

              {/* Formulaire Informations */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Nom Complet</label>
                  <input
                    type="text"
                    defaultValue={profile?.nom}
                    className="w-full px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-250 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50 outline-none transition-all shadow-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 mb-1.5">Rôle</label>
                  <input
                    type="text"
                    defaultValue={profile?.role || 'Administrateur'}
                    disabled
                    className="w-full px-3.5 py-2 text-xs font-bold text-slate-400 bg-slate-50 border border-slate-200 rounded-xl cursor-not-allowed shadow-inner uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Email</label>
                  <input
                    type="email"
                    defaultValue={profile?.email}
                    className="w-full px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-250 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50 outline-none transition-all shadow-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Prénom</label>
                  <input
                    type="text"
                    defaultValue={profile?.prenom || ''}
                    className="w-full px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-250 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50 outline-none transition-all shadow-xs"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* BLOC 2 : SÉCURITÉ & 2FA */}
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-6">
              <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <h2 className="text-sm font-black text-slate-900 tracking-tight">Sécurité</h2>
            </div>

            {/* Modification mot de passe */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Mot de passe actuel</label>
                <input type="password" placeholder="••••••••" className="w-full px-3.5 py-2 text-xs text-slate-800 bg-white border border-slate-250 rounded-xl outline-none shadow-xs focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Nouveau mot de passe</label>
                <input type="password" placeholder="••••••••" className="w-full px-3.5 py-2 text-xs text-slate-800 bg-white border border-slate-250 rounded-xl outline-none shadow-xs focus:border-indigo-500" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Confirmer le mot de passe</label>
                <input type="password" placeholder="••••••••" className="w-full px-3.5 py-2 text-xs text-slate-800 bg-white border border-slate-250 rounded-xl outline-none shadow-xs focus:border-indigo-500" />
              </div>
            </div>

            {/* Bannière d'activation 2FA */}
            <div className="border border-indigo-100 rounded-2xl bg-indigo-50/40 p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                {/* Badge Graphique Authenticator */}
                <div className="bg-indigo-600 font-mono text-[9px] font-black tracking-widest text-indigo-100 px-3 py-2 rounded-xl border border-indigo-500/30 shadow-xs flex items-center justify-center">
                  AUTH<span className="text-white">I</span>CATOR
                </div>
                <div>
                  <h4 className="text-xs font-black text-indigo-950 leading-tight">Double Authentification (2FA)</h4>
                  <p className="text-[10px] font-semibold text-indigo-600/80 mt-0.5">Ajoutez une couche de sécurité supplémentaire à votre compte.</p>
                </div>
              </div>

              {/* Bouton Toggle Switch */}
              <button
                onClick={() => setTwoFA(!twoFA)}
                className={`w-11 h-6 flex items-center rounded-full p-0.5 transition-colors duration-200 cursor-pointer outline-none ${twoFA ? 'bg-indigo-600' : 'bg-slate-300'}`}
              >
                <div className={`bg-white w-5 h-5 rounded-full shadow-md transform duration-200 ease-in-out ${twoFA ? 'translate-x-5' : 'translate-x-0'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE (1/3) : PRÉFÉRENCES DE L'APPLICATION */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-xs">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4 mb-6">
              <svg className="w-4 h-4 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
              </svg>
              <h2 className="text-sm font-black text-slate-900 tracking-tight">Préférences</h2>
            </div>

            {/* Menu Déroulant Langue */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Langue de l'interface</label>
              <div className="relative">
                <select className="w-full appearance-none px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-250 rounded-xl outline-none shadow-xs focus:border-indigo-500 cursor-pointer">
                  <option>Français</option>
                  <option>English</option>
                  <option>Español</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Sélecteurs de Thème */}
            <div className="mb-6">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Thème du système</label>
              <div className="grid grid-cols-3 gap-2.5">

                {/* Thème Clair */}
                <button
                  onClick={() => setTheme('clair')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center cursor-pointer transition-all ${theme === 'clair' ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 ring-2 ring-indigo-50' : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'}`}
                >
                  <svg className="w-4 h-4 mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z" />
                  </svg>
                  <span className="text-[10px] font-bold">Clair</span>
                </button>

                {/* Thème Sombre */}
                <button
                  onClick={() => setTheme('sombre')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center cursor-pointer transition-all ${theme === 'sombre' ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 ring-2 ring-indigo-50' : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'}`}
                >
                  <svg className="w-4 h-4 mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                  </svg>
                  <span className="text-[10px] font-bold">Sombre</span>
                </button>

                {/* Thème Système */}
                <button
                  onClick={() => setTheme('systeme')}
                  className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center cursor-pointer transition-all ${theme === 'systeme' ? 'border-indigo-600 bg-indigo-50/40 text-indigo-600 ring-2 ring-indigo-50' : 'border-slate-200 text-slate-500 bg-white hover:bg-slate-50'}`}
                >
                  <svg className="w-4 h-4 mb-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 21h6l-.75-4M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span className="text-[10px] font-bold">Système</span>
                </button>
              </div>
            </div>

            {/* Checkboxes Notifications */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">Notifications</label>
              <div className="space-y-2.5">
                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 border-slate-300 rounded-md focus:ring-indigo-500" />
                  <span>Nouvelles réservations</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 border-slate-300 rounded-md focus:ring-indigo-500" />
                  <span>Alertes système critiques</span>
                </label>
                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-800 cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 text-indigo-600 border-slate-300 rounded-md focus:ring-indigo-500" />
                  <span>Rapports hebdomadaires</span>
                </label>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER BAR STICKY EN BAS D'ÉCRAN */}
      <div className="fixed bottom-0 right-0 left-0 lg:left-64 bg-white border-t border-slate-200 p-4 flex justify-end gap-3 shadow-[0_-4px_12px_rgba(0,0,0,0.03)] z-50">
        <button className="px-5 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl transition-colors cursor-pointer">
          Annuler
        </button>
        <button className="flex items-center gap-2 px-5 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl transition-colors shadow-xs cursor-pointer">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
          </svg>
          Sauvegarder les modifications
        </button>
      </div>

    </div>
  );
}