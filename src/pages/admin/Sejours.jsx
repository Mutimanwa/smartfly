import React from 'react';

export default function AdminSejours() {
  // --- Données simulées pour les KPIs ---
  const kpis = [
    {
      title: "Total Établissements", value: "42", trend: "+3%", trendClass: "bg-emerald-50 text-emerald-600 border border-emerald-100",
      icon: <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>,
      iconBg: "bg-indigo-50"
    },
    {
      title: "Réservations Actives", value: "156", trend: "+12%", trendClass: "bg-rose-50 text-rose-600 border border-rose-100",
      icon: <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z"></path></svg>,
      iconBg: "bg-rose-50"
    },
    {
      title: "Taux d'Occupation", value: "88%", trend: "Stable", trendClass: "bg-slate-100 text-slate-600 border border-slate-200",
      icon: <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2"></path></svg>,
      iconBg: "bg-emerald-50"
    },
    {
      title: "Note Moyenne", value: "4.8 /5", trend: "+0.2", trendClass: "bg-emerald-50 text-emerald-600 border border-emerald-100",
      icon: <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"></path></svg>,
      iconBg: "bg-amber-50"
    }
  ];

  // --- Données pour les cartes d'établissements ---
  const establishments = [
    {
      name: "Ritz Carlton",
      location: "Dubaï, Émirats Arabes Unis",
      price: "$540",
      rating: "4.9",
      tag: "Luxe",
      tagClass: "bg-emerald-600 text-white",
      status: "Disponible",
      statusClass: "text-emerald-600 bg-emerald-500",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "The Grand Parisian",
      location: "Paris, France",
      price: "$320",
      rating: "4.7",
      tag: "Business",
      tagClass: "bg-indigo-600 text-white",
      status: "Limité",
      statusClass: "text-rose-600 bg-rose-500",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "Azure Maldives",
      location: "Atoll Nord, Maldives",
      price: "$1,250",
      rating: "5.0",
      tag: "Resort",
      tagClass: "bg-teal-600 text-white",
      status: "Complet",
      statusClass: "text-amber-700 bg-amber-700",
      image: "https://images.unsplash.com/photo-1439066615861-d1af74d74000?auto=format&fit=crop&w=600&q=80"
    }
  ];

  return (
    <div className="space-y-6 animate-fade-in p-6">
      
      {/* 1. EN-TÊTE DE LA PAGE */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Gestion des Séjours</h1>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Dashboard &gt; <span className="text-indigo-600">Séjours</span>
          </p>
        </div>
        <a href="/admin/sejours/ajouter">
          <button className="w-full md:w-auto flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
          Ajouter un établissement
        </button>
        </a>
        
      </div>

      {/* 2. CARTES KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-32 relative">
            <div className="flex justify-between items-start">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.iconBg}`}>
                {kpi.icon}
              </div>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${kpi.trendClass}`}>
                {kpi.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-bold text-slate-400 mb-0.5">{kpi.title}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 3. BARRE DE FILTRAGE RAPIDE */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-xs">
        <div className="flex flex-wrap items-center gap-4 w-full md:w-auto">
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-wider">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
            Filtrer par:
          </div>
          
          {/* Menu Déroulant Catégorie */}
          <div className="relative">
            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl pl-4 pr-8 py-2 outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors">
              <option>Catégorie: Toutes</option>
              <option>Luxe</option>
              <option>Business</option>
              <option>Resort</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          {/* Menu Déroulant Localisation */}
          <div className="relative">
            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl pl-4 pr-8 py-2 outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors">
              <option>Localisation: Partout</option>
              <option>Europe</option>
              <option>Moyen-Orient</option>
              <option>Asie & Pacifique</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>

          {/* Menu Déroulant Note */}
          <div className="relative">
            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold rounded-xl pl-4 pr-8 py-2 outline-none appearance-none cursor-pointer hover:bg-slate-100 transition-colors">
              <option>Note: Toutes</option>
              <option>4.5 et plus</option>
              <option>4.0 et plus</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-slate-400">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors self-end md:self-auto">
          Réinitialiser les filtres
        </button>
      </div>

      {/* 4. GRILLE DES ÉTABLISSEMENTS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {establishments.map((hotel, idx) => (
          <div key={idx} className="bg-white border border-slate-200 rounded-2xl shadow-xs overflow-hidden flex flex-col justify-between group hover:shadow-md transition-shadow">
            
            {/* Image d'illustration et Badges superposés */}
            <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
              <img 
                src={hotel.image} 
                alt={hotel.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Badge Note (Top Right) */}
              <div className="absolute top-3 right-3 bg-slate-900/60 backdrop-blur-xs text-white px-2 py-1 rounded-lg text-[11px] font-black flex items-center gap-1">
                <svg className="w-3 h-3 text-amber-400 fill-amber-400" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                {hotel.rating}
              </div>
              {/* Badge Catégorie (Bottom Left) */}
              <div className={`absolute bottom-3 left-3 px-2.5 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider ${hotel.tagClass}`}>
                {hotel.tag}
              </div>
            </div>

            {/* Détails du Contenu */}
            <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start">
                  <h3 className="text-base font-black text-slate-900 tracking-tight">{hotel.name}</h3>
                  <button className="text-slate-400 hover:text-slate-600 transition-colors p-1 -mr-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z"></path></svg>
                  </button>
                </div>
                
                <div className="flex items-center gap-1 text-slate-400 mt-1">
                  <svg className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  <span className="text-[11px] font-semibold tracking-wide text-slate-500 truncate">{hotel.location}</span>
                </div>
              </div>

              {/* Ligne Prix & Statut */}
              <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                <div>
                  <p className="text-[9px] font-black text-slate-400 tracking-wider uppercase">Prix Moyen / Nuit</p>
                  <p className="text-base font-black text-indigo-600 mt-0.5">{hotel.price}</p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] font-black text-slate-400 tracking-wider uppercase mb-1">Statut</p>
                  <span className={`inline-flex items-center gap-1.5 text-xs font-bold ${hotel.statusClass.split(' ')[0]}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${hotel.statusClass.split(' ')[1]}`}></span>
                    {hotel.status}
                  </span>
                </div>
              </div>

              {/* Actions en bas de carte */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button className="py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition-colors uppercase tracking-wide">
                  Modifier
                </button>
                <button className="py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition-colors uppercase tracking-wide shadow-xs shadow-indigo-100">
                  Réservations
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* 5. PAGINATION ACCESSIBLE */}
      <div className="flex justify-center items-center gap-1 pt-4">
        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 font-bold text-xs transition-colors">&lt;</button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-indigo-600 text-white font-black text-xs shadow-xs shadow-indigo-100">1</button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors">2</button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors">3</button>
        <span className="px-1 text-slate-400 font-bold text-xs">...</span>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs transition-colors">8</button>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-500 font-bold text-xs transition-colors">&gt;</button>
      </div>

    </div>
  );
}