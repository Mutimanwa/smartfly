import React from 'react';

export default function MesSejours() {

  const historique = [
    { destination: 'Agra, Inde', detail: 'Taj Mahal Explorer', duree: '8 jours', type: 'LOISIRS', montant: '3 450,00 €', statut: 'TERMINÉ' },
    { destination: 'Berlin, Allemagne', detail: 'Conférence Tech', duree: '4 jours', type: 'AFFAIRES', montant: '1 280,00 €', statut: 'TERMINÉ' },
    { destination: 'Londres, UK', detail: 'Anniversaire Weekend', duree: '3 jours', type: 'LOISIRS', montant: '0,00 €', statut: 'ANNULÉ' }
  ];

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans animate-fade-in">
      
      {/* 1. EN-TÊTE ET FILTRES RAPIDES */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Mes Séjours</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1">Gérez vos hébergements et réservations d'hôtel.</p>
        </div>
        
        {/* Sélecteurs d'années et types */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200/40">
            <button className="bg-white text-indigo-600 text-xs font-black px-3 py-1.5 rounded-lg shadow-3xs cursor-pointer">2024</button>
            <button className="text-slate-500 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer hover:text-slate-800">2023</button>
          </div>
          <select className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-xl outline-none cursor-pointer focus:border-indigo-500 shadow-3xs">
            <option>Tous les types</option>
            <option>Loisirs</option>
            <option>Affaires</option>
          </select>
        </div>
      </div>

      {/* 2. ZONE PRINCIPALE : PROCHAIN DÉPART & DOCUMENTS RAPIDES */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        
        {/* BANNIÈRE HÉROS : PROCHAIN DÉPART */}
        <div className="lg:col-span-2 bg-gradient-to-br from-indigo-600 to-violet-700 rounded-3xl p-6 text-white relative overflow-hidden shadow-sm flex flex-col justify-between min-h-[220px]">
          {/* Filigrane d'avion en fond absolu */}
          <div className="absolute right-6 bottom-4 text-white/10 pointer-events-none transform translate-x-4 translate-y-4">
            <svg className="w-48 h-48" fill="currentColor" viewBox="0 0 24 24">
              <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L14 19v-5.5L21 16z"/>
            </svg>
          </div>

          <div className="flex justify-between items-start z-10">
            <span className="bg-white/20 text-white text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-md backdrop-blur-md">
              PROCHAIN DÉPART : DANS 4 JOURS
            </span>
            <button className="text-white/80 hover:text-white cursor-pointer text-xl font-bold">•••</button>
          </div>

          <div className="mt-6 z-10">
            <h2 className="text-3xl font-black tracking-tight">Tokyo, Japon</h2>
            <p className="text-xs font-medium text-indigo-100/90 mt-1">14 Octobre - 22 Octobre 2024 • Vol AF274</p>
          </div>

          <div className="flex items-center gap-4 mt-6 pt-4 border-t border-white/10 z-10">
            <div className="flex items-center">
              <div className="w-7 h-7 rounded-full bg-slate-200 border-2 border-indigo-600 overflow-hidden">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60" alt="Avatar" className="w-full h-full object-cover" />
              </div>
              <span className="bg-indigo-800 text-white text-[9px] font-black w-6 h-6 rounded-full flex items-center justify-center -ml-2 border-2 border-indigo-600">+1</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-50">
              <span>🏨</span>
              <span className="underline decoration-indigo-300/60 cursor-pointer">Park Hyatt Tokyo</span>
            </div>
          </div>
        </div>

        {/* BLOC : DOCUMENTS RAPIDES */}
        <div className="bg-white border border-slate-200/80 rounded-3xl p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Documents Rapides</h3>
            <button className="text-indigo-600 text-xs font-black hover:underline cursor-pointer">Tout voir</button>
          </div>

          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {/* Document 1 : Passeport */}
            <div className="flex items-center justify-between p-3 border border-slate-100 bg-slate-50/50 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center text-sm">📕</div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">Passeport</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">EXPIRE : JAN 2029</p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-700 cursor-pointer p-1">📥</button>
            </div>

            {/* Document 2 : Billets */}
            <div className="flex items-center justify-between p-3 border border-slate-100 bg-slate-50/50 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center text-sm">🎟️</div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">Billets Tokyo</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">VOL AF274 • PDF</p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-700 cursor-pointer p-1">📥</button>
            </div>

            {/* Document 3 : Assurance */}
            <div className="flex items-center justify-between p-3 border border-slate-100 bg-slate-50/50 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-500 flex items-center justify-center text-sm">🛡️</div>
                <div>
                  <h4 className="text-xs font-black text-slate-800">Assurance Voyage</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase mt-0.5">VALIDITÉ MONDIALE</p>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-700 cursor-pointer p-1">📥</button>
            </div>
          </div>
        </div>

      </div>

      {/* 3. LES PROJETS DE SÉJOURS ACTUELS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        
        {/* CARTE 1 : PARIS (LOISIRS) */}
        <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-2xs flex flex-col justify-between">
          <div className="h-40 relative">
            <img src="https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&auto=format&fit=crop&q=60" alt="Paris" className="w-full h-full object-cover" />
            <span className="absolute top-3 right-4 bg-amber-400 text-slate-950 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-2xs">
              LOISIRS
            </span>
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-sm font-black text-slate-900 tracking-tight">Paris, France</h4>
                <p className="text-[10px] font-bold text-slate-400 mt-0.5">05 - 12 Décembre 2024</p>
              </div>
              <button className="text-slate-400 hover:text-slate-700 font-bold text-sm">⋮</button>
            </div>
            
            <div className="grid grid-cols-2 gap-2 my-4 pt-3 border-t border-slate-50 text-[11px] font-bold text-slate-400">
              <div>
                <span className="block text-[10px] text-indigo-500 font-black tracking-wide">✈ VOL</span>
                <span className="text-slate-800 font-extrabold block mt-0.5">Air France</span>
              </div>
              <div>
                <span className="block text-[10px] text-emerald-500 font-black tracking-wide">🏨 HÔTEL</span>
                <span className="text-slate-800 font-extrabold block mt-0.5 truncate">Hôtel Le Meurice</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-3xs">Gérer</button>
              <button className="border border-slate-200 hover:bg-slate-50 text-slate-600 p-2 rounded-xl transition-all cursor-pointer">🗺️</button>
            </div>
          </div>
        </div>

        {/* CARTE 2 : DUBAÏ (AFFAIRES) */}
        <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-2xs flex flex-col justify-between">
          <div className="h-40 relative">
            <img src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=400&auto=format&fit=crop&q=60" alt="Dubaï" className="w-full h-full object-cover" />
            <span className="absolute top-3 right-4 bg-teal-400 text-slate-950 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-2xs">
              AFFAIRES
            </span>
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="text-sm font-black text-slate-900 tracking-tight">Dubaï, EAU</h4>
                <p className="text-[10px] font-bold text-slate-400 mt-0.5">20 - 25 Janvier 2025</p>
              </div>
              <button className="text-slate-400 hover:text-slate-700 font-bold text-sm">⋮</button>
            </div>
            
            <div className="grid grid-cols-2 gap-2 my-4 pt-3 border-t border-slate-50 text-[11px] font-bold text-slate-400">
              <div>
                <span className="block text-[10px] text-indigo-500 font-black tracking-wide">✈ VOL</span>
                <span className="text-slate-800 font-extrabold block mt-0.5">Emirates</span>
              </div>
              <div>
                <span className="block text-[10px] text-emerald-500 font-black tracking-wide">🏨 HÔTEL</span>
                <span className="text-slate-800 font-extrabold block mt-0.5 truncate">The Ritz-Carlton</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-3xs">Gérer</button>
              <button className="border border-slate-200 hover:bg-slate-50 text-slate-600 p-2 rounded-xl transition-all cursor-pointer">🗺️</button>
            </div>
          </div>
        </div>

        {/* BLOC INTERACTIF : PLANIFIER UN NOUVEAU PROJET */}
        <div className="border-2 border-dashed border-slate-200 hover:border-indigo-400 rounded-3xl p-6 flex flex-col items-center justify-center text-center bg-white/40 group transition-all min-h-[300px] cursor-pointer">
          <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-500 group-hover:bg-indigo-50 group-hover:text-indigo-600 flex items-center justify-center text-xl font-bold transition-colors shadow-3xs">
            +
          </div>
          <h4 className="text-sm font-black text-slate-800 mt-4 tracking-tight">Planifier un nouveau projet</h4>
          <p className="text-[11px] font-medium text-slate-400 mt-1 max-w-[180px]">Où souhaitez-vous aller ?</p>
        </div>

      </div>

      {/* 4. TABLEAU : HISTORIQUE DES VOYAGES */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Historique des voyages</h3>
          <button className="text-indigo-600 text-xs font-black hover:underline flex items-center gap-1 cursor-pointer">
            Voir tout l'historique <span>›</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-6">Destination</th>
                <th className="py-3 px-6">Dates</th>
                <th className="py-3 px-6 text-center w-28">Type</th>
                <th className="py-3 px-6 text-right w-36">Montant Total</th>
                <th className="py-3 px-6 text-center w-32">Statut</th>
                <th className="py-3 px-6 text-center w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs font-bold text-slate-700">
              {historique.map((trip, idx) => (
                <tr key={idx} className="hover:bg-slate-50/40 transition-colors">
                  {/* Destination avec petite vignette */}
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 overflow-hidden shadow-3xs">
                        <div className="w-full h-full bg-indigo-900/10 flex items-center justify-center text-sm">🌍</div>
                      </div>
                      <div>
                        <span className="block font-extrabold text-slate-900">{trip.destination}</span>
                        <span className="block text-[10px] font-medium text-slate-400 mt-0.5">{trip.detail}</span>
                      </div>
                    </div>
                  </td>
                  
                  {/* Durée / Description floue de la colonne maquette */}
                  <td className="py-4 px-6 text-slate-500 font-semibold whitespace-nowrap">
                    Gérez vos hébergements et réservations d'hôtel.
                    <span className="block text-[10px] text-slate-400 font-medium mt-0.5">{trip.duree}</span>
                  </td>
                  
                  {/* Type Badge */}
                  <td className="py-4 px-6 text-center whitespace-nowrap">
                    <span className={`inline-block text-[9px] font-black px-2 py-0.5 rounded-md ${
                      trip.type === 'LOISIRS' ? 'bg-amber-50 text-amber-600' : 'bg-teal-50 text-teal-600'
                    }`}>
                      {trip.type}
                    </span>
                  </td>
                  
                  {/* Montant */}
                  <td className="py-4 px-6 text-right font-black text-slate-800 whitespace-nowrap">
                    {trip.montant}
                  </td>
                  
                  {/* Statut */}
                  <td className="py-4 px-6 text-center whitespace-nowrap">
                    <span className={`inline-flex items-center gap-1.5 text-[10px] font-black ${
                      trip.statut === 'TERMINÉ' ? 'text-emerald-600' : 'text-rose-500'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${trip.statut === 'TERMINÉ' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                      {trip.statut}
                    </span>
                  </td>

                  {/* Bouton d'accès ou document */}
                  <td className="py-4 px-6 text-center text-slate-400 text-sm whitespace-nowrap">
                    <button className="hover:text-slate-700 cursor-pointer p-1">
                      {trip.statut === 'TERMINÉ' ? '📄' : '🚫'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}