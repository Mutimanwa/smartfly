import React from 'react';

export default function AjouterVol() {
  return (
    <div className="space-y-6 animate-fade-in p-6">
      
      {/* 1. EN-TÊTE DE LA PAGE ET BREADCRUMB */}
      <div className="flex justify-between items-center">
        <div>
          <p className="text-xs font-semibold text-slate-500 mb-1">
            Gestion des vols &gt; <span className="text-indigo-600">Ajouter un vol</span>
          </p>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Nouveau Vol Commercial</h1>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          Annuler
        </button>
      </div>

      {/* 2. CARTE PRINCIPALE DU FORMULAIRE */}
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-8">
        
        {/* En-tête du formulaire */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-slate-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div>
              <h2 className="text-lg font-black text-slate-900">Détails de l'itinéraire</h2>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">Veuillez renseigner les informations opérationnelles</p>
            </div>
          </div>
          <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-xl flex flex-col items-center justify-center">
            <span className="text-[9px] font-bold text-slate-500 tracking-wider">STATUT INITIAL</span>
            <span className="text-xs font-black text-indigo-600 uppercase tracking-wide">Programmé</span>
          </div>
        </div>

        {/* Grille du formulaire */}
        <form className="space-y-6">
          
          {/* Ligne 1 : Numéro & Compagnie */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Numéro de Vol</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <span className="text-lg font-bold">#</span>
                </div>
                <input type="text" placeholder="ex: AF274" className="w-full border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Compagnie Aérienne</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>
                </div>
                <select className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-10 text-sm font-semibold text-slate-900 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer">
                  <option value="" disabled selected>Sélectionner une compagnie</option>
                  <option value="af">Air France</option>
                  <option value="ek">Emirates</option>
                  <option value="jl">Japan Airlines</option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
          </div>

          {/* Ligne 2 : Bloc Aéroports (Avec design de fond) */}
          <div className="relative border border-slate-200 rounded-2xl p-6 overflow-hidden bg-white">
            {/* Décoration de fond subtile (icône carte/itinéraire) */}
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 text-slate-50 opacity-50 pointer-events-none" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/>
            </svg>

            <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Aéroport de Départ (IATA)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-indigo-600">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064"></path></svg>
                  </div>
                  <input type="text" placeholder="ex: CDG" className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Aéroport d'Arrivée (IATA)</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-rose-500">
                    <svg className="w-5 h-5 transform rotate-90" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064"></path></svg>
                  </div>
                  <input type="text" placeholder="ex: JFK" className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Ligne 3 : Dates et Heures */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Départ (Date & Heure)</label>
              <input type="datetime-local" className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Arrivée (Date & Heure)</label>
              <input type="datetime-local" className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            </div>
          </div>

          {/* Ligne 4 : Porte & Appareil */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Porte d'embarquement</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                </div>
                <input type="text" placeholder="ex: B42" className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Modèle d'appareil</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                  <svg className="w-5 h-5 transform -rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>
                </div>
                <input type="text" placeholder="ex: Airbus A350-1000" className="w-full border border-slate-200 rounded-xl py-3 pl-11 pr-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
            </div>
          </div>

          <hr className="border-slate-100 my-8" />

          {/* Actions du formulaire */}
          <div className="flex flex-col sm:flex-row justify-end items-center gap-4">
            <button type="button" className="text-sm font-bold text-slate-600 hover:text-slate-900 transition-colors px-4 py-2">
              Annuler l'opération
            </button>
            <button type="submit" className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-bold text-sm rounded-xl hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path></svg>
              Ajouter le vol
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}