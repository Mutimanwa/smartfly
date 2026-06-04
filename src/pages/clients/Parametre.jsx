export default function Parametres() {
  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans">
      {/* En-tête de page */}
      <div className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Dashboard &gt; Profil</h1>
        <p className="text-slate-600 font-bold mt-1">Profil Administrateur</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* COLONNE GAUCHE & CENTRE : INFOS PERSONNELLES & SÉCURITÉ */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Informations Personnelles */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h2 className="flex items-center gap-2 text-lg font-black text-slate-800 mb-6">
              <span className="text-indigo-600">👤</span> Informations Personnelles
            </h2>
            <div className="flex flex-col sm:flex-row gap-8 items-center">
              <div className="relative">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" alt="Admin" className="w-24 h-24 rounded-full object-cover border-4 border-slate-100" />
                <button className="absolute bottom-0 right-0 bg-indigo-600 text-white p-1.5 rounded-full border-2 border-white shadow-sm cursor-pointer">📷</button>
              </div>
              <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <div>
                  <label className="text-xs font-black text-slate-500 uppercase">Nom Complet</label>
                  <input type="text" defaultValue="Nelson blessing" className="w-full mt-1 p-2.5 border border-slate-200 rounded-lg font-bold text-slate-800" />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-500 uppercase">Rôle</label>
                  <input type="text" defaultValue="Administrateur Principal" disabled className="w-full mt-1 p-2.5 bg-slate-50 border border-slate-200 rounded-lg font-bold text-slate-500" />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-500 uppercase">Email</label>
                  <input type="email" defaultValue="admin@smartfly.com" className="w-full mt-1 p-2.5 border border-slate-200 rounded-lg font-bold text-slate-800" />
                </div>
                <div>
                  <label className="text-xs font-black text-slate-500 uppercase">Téléphone</label>
                  <input type="tel" defaultValue="+256 66 32 28 78" className="w-full mt-1 p-2.5 border border-slate-200 rounded-lg font-bold text-slate-800" />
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