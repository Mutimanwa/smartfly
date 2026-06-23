import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function Parametres() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Chargement du profil utilisateur
   */
  useEffect(() => {
    let mounted = true;
    api.get('/auth/me')
      .then(data => {
        if (!mounted) return;
        setUser(data);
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

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans uppercase tracking-widest text-xs">Initialisation de votre profil sécurisé...</div>;

  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans animate-fade-in">
      {/* En-tête de page */}
      <div className="mb-10">
        <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Votre Profil</h1>
        <p className="text-slate-400 font-bold mt-1 text-xs uppercase tracking-widest">Espace Voyageur Certifié SmartFly</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

        {/* COLONNE GAUCHE & CENTRE : INFOS PERSONNELLES & SÉCURITÉ */}
        <div className="lg:col-span-2 space-y-10">

          {/* Informations Personnelles */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm transition-all hover:shadow-xl hover:shadow-slate-200/50">
            <h2 className="flex items-center gap-3 text-xl font-black text-slate-900 mb-8">
              <span className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-lg">👤</span>
              Détails Privés
            </h2>
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="relative group">
                <div className="w-32 h-32 rounded-[40px] overflow-hidden border-4 border-slate-50 shadow-inner">
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop" alt="User" className="w-full h-full object-cover transition-transform group-hover:scale-110" />
                </div>
                <button className="absolute -bottom-2 -right-2 bg-indigo-600 text-white p-2.5 rounded-2xl border-4 border-white shadow-lg hover:bg-black transition-colors cursor-pointer">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                </button>
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom Complet</label>
                  <input type="text" defaultValue={`${user?.prenom || ''} ${user?.nom || ''}`} className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-4 py-3.5 font-bold text-slate-900 focus:bg-white focus:border-indigo-400 transition-all outline-none" />
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Statut du Compte</label>
                  <input type="text" defaultValue={user?.role === 'admin' ? "Administrateur" : "Voyageur Premium"} disabled className="w-full bg-slate-100 border border-transparent rounded-2xl px-4 py-3.5 font-black text-indigo-600 cursor-not-allowed opacity-80" />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Adresse E-mail</label>
                  <input type="email" defaultValue={user?.email} className="w-full bg-slate-50/50 border border-slate-100 rounded-2xl px-4 py-3.5 font-bold text-slate-900 focus:bg-white focus:border-indigo-400 transition-all outline-none" />
                </div>
              </div>
            </div>
          </div>

          {/* Sécurité */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-6">
              <span className="text-indigo-600">🛡️</span> Sécurité
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              {['Mot de passe actuel', 'Nouveau mot de passe', 'Confirmer le mot de passe'].map((label) => (
                <div key={label}>
                  <label className="text-xs font-black text-slate-500 uppercase">{label}</label>
                  <input type="password" defaultValue="********" className="w-full mt-1 p-2.5 border border-slate-200 rounded-lg font-bold" />
                </div>
              ))}
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <h4 className="font-black text-slate-800">Double Authentification (2FA)</h4>
                <p className="text-xs text-slate-500 font-bold max-w-sm mt-1">Ajoutez une couche de sécurité supplémentaire à votre compte.</p>
              </div>
              <button className="w-10 h-5 bg-indigo-600 rounded-full relative shadow-inner">
                <span className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></span>
              </button>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : PRÉFÉRENCES */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs h-fit">
          <h2 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-6">
            <span className="text-indigo-600">⚙️</span> Préférences
          </h2>

          <div className="space-y-6">
            <div>
              <label className="text-xs font-black text-slate-500 uppercase">Langue de l'interface</label>
              <select className="w-full mt-1 p-2.5 border border-slate-200 rounded-lg font-bold text-slate-800">
                <option>Français</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-black text-slate-500 uppercase mb-3 block">Thème du système</label>
              <div className="grid grid-cols-3 gap-2">
                {['Clair', 'Sombre', 'Système'].map((t, i) => (
                  <button key={t} className={`p-3 border rounded-xl text-center ${i === 0 ? 'border-indigo-600 bg-indigo-50 text-indigo-700' : 'border-slate-200'}`}>
                    <div className="text-lg mb-1">{i === 0 ? '☀️' : i === 1 ? '🌙' : '🖥️'}</div>
                    <span className="text-[10px] font-black">{t}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-black text-slate-500 uppercase mb-3 block">Notifications</label>
              <div className="space-y-3">
                {['Nouvelles réservations', 'Alertes système critiques', 'Rapports hebdomadaires'].map((n, i) => (
                  <label key={n} className="flex items-center gap-3 font-bold text-slate-700 cursor-pointer">
                    <input type="checkbox" defaultChecked={i < 2} className="w-4 h-4 accent-indigo-600" />
                    {n}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Boutons d'action pied de page */}
      <div className="mt-8 flex justify-end gap-4">
        <button className="px-6 py-2.5 font-bold text-slate-600 hover:text-slate-800">Annuler</button>
        <button className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700">Sauvegarder les modifications</button>
      </div>
    </div>
  );
}