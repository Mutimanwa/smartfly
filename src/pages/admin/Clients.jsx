import React from 'react';

export default function Clients() {
  return (
    <div className="space-y-6 animate-fade-in p-6 bg-slate-50/50 min-h-screen">
      
      {/* FIL D'ARIANE & EN-TÊTE DE PAGE */}
      <div>
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 mb-1">
          <span>Dashboard</span>
          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-slate-600 font-bold">Gestion des Clients</span>
        </div>
        <h1 className="text-2xl font-black text-slate-950 tracking-tight">Gestion des Clients</h1>
        <p className="text-xs font-semibold text-slate-500 mt-0.5">
          Gérez votre base de données voyageurs et leurs programmes de fidélité.
        </p>
      </div>

      {/* 1. SECTIONS DES CARTES KPI */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* KPI 1 : Total Clients */}
        <div className="bg-white p-5 border border-slate-200/80 rounded-2xl shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            </div>
            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100/60 px-2 py-0.5 rounded-md">+4.2%</span>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Clients</p>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">2,450</h3>
            {/* Barre de progression bleue */}
            <div className="w-full bg-slate-100 h-1 rounded-full mt-3 overflow-hidden">
              <div className="bg-indigo-600 h-full rounded-full w-2/3"></div>
            </div>
          </div>
        </div>

        {/* KPI 2 : Nouveaux ce mois */}
        <div className="bg-white p-5 border border-slate-200/80 rounded-2xl shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"></path></svg>
            </div>
            <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 border border-emerald-100/60 px-2 py-0.5 rounded-md">+12%</span>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Nouveaux ce mois</p>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">124</h3>
            {/* Mini Histogramme */}
            <div className="flex items-end gap-1.5 h-4 mt-3">
              <div className="bg-emerald-200/60 w-full h-2 rounded-xs"></div>
              <div className="bg-emerald-200/60 w-full h-3 rounded-xs"></div>
              <div className="bg-emerald-200/60 w-full h-2.5 rounded-xs"></div>
              <div className="bg-emerald-600 w-full h-4 rounded-xs"></div>
            </div>
          </div>
        </div>

        {/* KPI 3 : Clients VIP */}
        <div className="bg-white p-5 border border-slate-200/80 rounded-2xl shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-9 h-9 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"></path></svg>
            </div>
            <span className="text-[10px] font-bold text-slate-400">Fidélité</span>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Clients VIP</p>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">450</h3>
            <p className="text-[10px] font-semibold text-slate-400 mt-2">18% de la base totale</p>
          </div>
        </div>

        {/* KPI 4 : Taux de Rétention */}
        <div className="bg-white p-5 border border-slate-200/80 rounded-2xl shadow-xs flex flex-col justify-between h-36">
          <div className="flex justify-between items-start">
            <div className="w-9 h-9 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"></path></svg>
            </div>
            <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">Excellente</span>
          </div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Taux de Rétention</p>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-0.5">92%</h3>
            {/* Avatars empilés miniatures */}
            <div className="flex -space-x-1.5 mt-2.5">
              <img className="w-4.5 h-4.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=40&q=80" alt="" />
              <img className="w-4.5 h-4.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=40&q=80" alt="" />
              <img className="w-4.5 h-4.5 rounded-full border border-white object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=40&q=80" alt="" />
            </div>
          </div>
        </div>
      </div>

      {/* 2. BLOC PRINCIPAL DE FILTRES ET TABLEAU DÉTAILLÉ */}
      <div className="bg-white border border-slate-200/90 rounded-2xl shadow-xs overflow-hidden">
        
        {/* BARRE DE RECHERCHE ET UTILITIES */}
        <div className="p-4 flex flex-col sm:flex-row justify-between gap-4 items-center border-b border-slate-100">
          
          {/* Input de recherche */}
          <div className="relative w-full sm:max-w-md">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input 
              type="text" 
              placeholder="Nom, email, référence..." 
              className="w-full pl-10 pr-4 py-2 text-xs font-semibold text-slate-800 placeholder-slate-400 bg-white border border-slate-250 rounded-xl outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50 transition-all shadow-2xs"
            />
          </div>

          {/* Sélecteur de statut et bouton d'action */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <span className="text-xs font-bold text-slate-700 whitespace-nowrap">Statut Fidélité :</span>
            <div className="relative min-w-[110px]">
              <select className="w-full appearance-none bg-white border border-slate-250 rounded-xl pl-3 pr-8 py-2 text-xs font-bold text-slate-800 outline-none cursor-pointer">
                <option>Tous</option>
                <option>VIP</option>
                <option>Gold</option>
                <option>Silver</option>
                <option>Bronze</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2.5 text-slate-400">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
              </div>
            </div>
            
            {/* Bouton Filtres Avancés */}
            <button className="p-2 border border-slate-250 rounded-xl bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer shadow-2xs">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
            </button>
          </div>
        </div>

        {/* TABLEAU DES COMPTES CLIENTS */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-[10px] font-black uppercase text-slate-400 tracking-wider">
                <th className="py-3 px-6">Client</th>
                <th className="py-3 px-4">Statut Fidélité</th>
                <th className="py-3 px-4">Dernier Voyage</th>
                <th className="py-3 px-4">Total Dépensé</th>
                <th className="py-3 px-6 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
              
              {/* Client 1 : VIP */}
              <tr className="hover:bg-slate-50/40 transition-colors">
                <td className="py-4 px-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                    <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="" className="w-full h-full object-cover"/>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Sophie Ludjwa</div>
                    <div className="text-[10px] font-semibold text-slate-400 mt-0.5">sophie.L@voyage.com</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-rose-50 text-rose-600 border border-rose-100/60">
                    ✦ VIP
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="text-slate-800 font-bold">12 Jan 2024</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">Maldives • Resort Luxury</div>
                </td>
                <td className="py-4 px-4 font-black text-slate-900 text-sm">12,450.00 €</td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-center gap-3 text-indigo-600">
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg></button>
                    <button className="text-rose-500 hover:text-rose-700 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                  </div>
                </td>
              </tr>

              {/* Client 2 : GOLD */}
              <tr className="hover:bg-slate-50/40 transition-colors">
                <td className="py-4 px-6 flex items-center gap-3">
                  {/* Avatar par défaut initiales */}
                  <div className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-bold text-xs flex items-center justify-center border border-indigo-100">
                    JL
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Jean-Luc Matayio</div>
                    <div className="text-[10px] font-semibold text-slate-400 mt-0.5">jl.matayo@email.com</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-50 text-amber-600 border border-amber-100/50">
                    ✦ GOLD
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="text-slate-800 font-bold">05 Déc 2023</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">Tokyo • Business Trip</div>
                </td>
                <td className="py-4 px-4 font-black text-slate-900 text-sm">8,200.50 €</td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-center gap-3 text-indigo-600">
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg></button>
                    <button className="text-rose-500 hover:text-rose-700 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                  </div>
                </td>
              </tr>

              {/* Client 3 : SILVER */}
              <tr className="hover:bg-slate-50/40 transition-colors">
                <td className="py-4 px-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                    <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80" alt="" className="w-full h-full object-cover"/>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Amélie watibwa</div>
                    <div className="text-[10px] font-semibold text-slate-400 mt-0.5">amelie.w@work.com</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200/60">
                    ✦ SILVER
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="text-slate-800 font-bold">22 Nov 2023</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">Paris • Weekend break</div>
                </td>
                <td className="py-4 px-4 font-black text-slate-900 text-sm">3,120.00 €</td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-center gap-3 text-indigo-600">
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg></button>
                    <button className="text-rose-500 hover:text-rose-700 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                  </div>
                </td>
              </tr>

              {/* Client 4 : BRONZE */}
              <tr className="hover:bg-slate-50/40 transition-colors">
                <td className="py-4 px-6 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-100 border border-slate-200">
                    <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="" className="w-full h-full object-cover"/>
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">Thomas Tito</div>
                    <div className="text-[10px] font-semibold text-slate-400 mt-0.5">thomas.t@gmail.com</div>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-flex items-center gap-1 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 border border-orange-100/50">
                    ✦ BRONZE
                  </span>
                </td>
                <td className="py-4 px-4">
                  <div className="text-slate-800 font-bold">15 Oct 2023</div>
                  <div className="text-[10px] text-slate-400 font-medium mt-0.5">Lyon • Family trip</div>
                </td>
                <td className="py-4 px-4 font-black text-slate-900 text-sm">1,450.75 €</td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-center gap-3 text-indigo-600">
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg></button>
                    <button className="hover:text-indigo-800 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg></button>
                    <button className="text-rose-500 hover:text-rose-700 cursor-pointer"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-4v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg></button>
                  </div>
                </td>
              </tr>

            </tbody>
          </table>
        </div>

        {/* 3. BARRE DE PAGINATION INFERIEURE */}
        <div className="bg-slate-50/50 px-6 py-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-slate-100 text-xs font-semibold text-slate-500">
          <div>
            Affichage de <span className="text-slate-800 font-bold">1 à 10</span> sur <span className="text-slate-800 font-bold">2,450</span> clients
          </div>
          
          <div className="flex items-center gap-1.5">
            {/* Précédent */}
            <button className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-600 disabled:opacity-50 transition-colors cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path></svg>
            </button>
            {/* Pages */}
            <button className="px-3 py-1.5 rounded-lg text-white bg-indigo-600 font-bold shadow-2xs cursor-pointer">1</button>
            <button className="px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer">2</button>
            <button className="px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer">3</button>
            <span className="px-1.5 text-slate-400">...</span>
            <button className="px-3 py-1.5 rounded-lg hover:bg-slate-100 text-slate-700 cursor-pointer">245</button>
            {/* Suivant */}
            <button className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-colors cursor-pointer">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}