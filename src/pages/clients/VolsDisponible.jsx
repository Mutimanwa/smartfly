import React from 'react';

export default function VolsDisponibles() {
  // Liste des vols calquée sur la maquette "vols disponible_2.png"
  const vols = [
    {
      compagnie: 'AIR FRANCE',
      logo: '✈️', // Remplacer par une image ou icône réelle si nécessaire
      depart: '10:45',
      arrivee: '22:30',
      duree: '11h 45m',
      escales: 'Direct',
      isDirect: true,
      prix: '845€',
      mention: 'Inclus : 1 bagage',
      badge: null
    },
    {
      compagnie: 'EMIRATES',
      logo: '✨',
      depart: '14:20',
      arrivee: '05:40',
      duree: '15h 20m',
      escales: '1 escale (DXB)',
      isDirect: false,
      prix: '720€',
      mention: 'Prix le plus bas',
      badge: { texte: 'Éco-responsable', style: 'bg-emerald-400 text-slate-950' }
    },
    {
      compagnie: 'JAPAN AIRLINES',
      logo: '🌸',
      depart: '19:00',
      arrivee: '07:05',
      duree: '12h 05m',
      escales: 'Direct',
      isDirect: true,
      prix: '910€',
      mention: 'Meilleur confort',
      badge: null,
      customMentionStyle: 'text-emerald-600 font-black'
    }
  ];

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans animate-fade-in">
      
      {/* 1. BARRE DE RÉCAPITULATIF DE RECHERCHE */}
      <div className="max-w-6xl mx-auto bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        {/* Départ */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center gap-3">
          <span className="text-slate-400 text-xs">🛫</span>
          <div>
            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Départ</span>
            <span className="text-xs font-extrabold text-slate-800">Paris (CDG)</span>
          </div>
        </div>

        {/* Destination */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center gap-3">
          <span className="text-slate-400 text-xs">🛬</span>
          <div>
            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Destination</span>
            <span className="text-xs font-extrabold text-slate-800">Tokyo (HND)</span>
          </div>
        </div>

        {/* Date */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center gap-3">
          <span className="text-slate-400 text-xs">📅</span>
          <div>
            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Date</span>
            <span className="text-xs font-extrabold text-slate-800">12 Oct. 2024</span>
          </div>
        </div>

        {/* Passagers & Bouton Modifier */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-xs">👤</span>
            <div>
              <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Passagers</span>
              <span className="text-xs font-extrabold text-slate-800">1 Adulte</span>
            </div>
          </div>
          <button className="text-indigo-600 hover:text-indigo-700 font-black text-xs px-3 py-1 bg-indigo-50 rounded-lg cursor-pointer transition-colors">
            Modifier
          </button>
        </div>
      </div>

      {/* 2. CONTENU PRINCIPAL : FILTRES GAUCHE & RÉSULTATS DROITE */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* COLONNE GAUCHE : FILTRES */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs space-y-6">
          <h2 className="text-sm font-black text-slate-800 tracking-tight">Filtres</h2>
          
          {/* Filtre : Budget */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-700">Budget Max:</span>
              <span className="text-slate-900 font-extrabold">1200€</span>
            </div>
            {/* Ligne de simulation de slider */}
            <div className="h-1.5 bg-slate-100 rounded-full relative mt-1">
              <div className="absolute left-0 right-1/2 h-full bg-indigo-600 rounded-full"></div>
              <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-indigo-600 border-2 border-white rounded-full shadow-xs cursor-pointer"></div>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400 pt-1">
              <span>300€</span>
              <span>2500€</span>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Filtre : Escales */}
          <div className="space-y-2.5">
            <span className="block text-xs font-black text-slate-700">Escales</span>
            <div className="space-y-2 text-xs font-bold text-slate-600">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Direct</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>1 escale</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>2+ escales</span>
              </label>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Filtre : Heures de départ */}
          <div className="space-y-2.5">
            <span className="block text-xs font-black text-slate-700">Heures de départ</span>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-600">
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Matin</button>
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Après-midi</button>
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Soir</button>
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Nuit</button>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Filtre : Compagnies */}
          <div className="space-y-2.5">
            <span className="block text-xs font-black text-slate-700">Compagnies</span>
            <div className="space-y-2 text-xs font-bold text-slate-600">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Air France</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Emirates</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Japan Airlines</span>
              </label>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : LISTE DES VOLS */}
        <div className="lg:col-span-3 space-y-4">
          
          {/* Compteur et Tri */}
          <div className="flex justify-between items-center px-1">
            <p className="text-sm font-bold text-slate-500">
              <span className="text-indigo-600 font-black">12 vols</span> trouvés pour Paris vers Tokyo
            </p>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="text-slate-400">Trier par :</span>
              <select className="text-indigo-600 font-black bg-transparent outline-none cursor-pointer">
                <option>Le moins cher</option>
                <option>Le plus rapide</option>
              </select>
            </div>
          </div>

          {/* Boucle d'affichage des cartes de vols */}
          {vols.map((vol, index) => (
            <div 
              key={index} 
              className="bg-white border border-slate-200/80 rounded-2xl shadow-2xs p-5 relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 hover:border-slate-300 transition-all"
            >
              {/* Badge Éco-responsable posé en haut à droite absolu si existant */}
              {vol.badge && (
                <span className={`absolute top-0 right-0 ${vol.badge.style} text-[9px] font-black px-3 py-1 rounded-bl-xl tracking-wide uppercase`}>
                  {vol.badge.texte}
                </span>
              )}

              {/* Bloc Gauche : Compagnie Logotype */}
              <div className="flex items-center gap-4 min-w-[140px]">
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-xl shadow-3xs">
                  {vol.logo}
                </div>
                <span className="text-[10px] font-black text-slate-800 tracking-wider uppercase">
                  {vol.compagnie}
                </span>
              </div>

              {/* Bloc Central : Horaires & Trajet (Segmenté asymétrique) */}
              <div className="flex-1 flex items-center justify-between max-w-md mx-auto w-full">
                {/* Départ */}
                <div className="text-center sm:text-left">
                  <span className="block text-xl font-black text-slate-900 tracking-tight">{vol.depart}</span>
                  <span className="block text-[10px] font-bold text-slate-400 mt-0.5">CDG</span>
                </div>

                {/* Trajet indicateur visuel */}
                <div className="flex-1 flex flex-col items-center mx-6 relative">
                  <span className="text-[10px] font-bold text-slate-400 mb-1">{vol.duree}</span>
                  
                  {/* Ligne & points */}
                  <div className="w-full h-0.5 bg-slate-200 relative flex items-center justify-center">
                    {vol.isDirect ? (
                      <div className="bg-indigo-600 p-0.5 rounded-full text-white transform rotate-90 text-[10px] absolute z-10">
                        🛫
                      </div>
                    ) : (
                      <>
                        {/* Point d'escale rouge */}
                        <div className="w-2 h-2 rounded-full bg-rose-500 border border-white absolute left-1/2 -translate-x-1/2"></div>
                        <div className="bg-slate-400 p-0.5 rounded-full text-white transform rotate-90 text-[8px] absolute right-4">
                          🛫
                        </div>
                      </>
                    )}
                  </div>

                  <span className={`text-[9px] font-black mt-1 uppercase ${vol.isDirect ? 'text-emerald-600' : 'text-rose-500 text-center leading-tight'}`}>
                    {vol.isDirect ? 'Direct' : vol.escales}
                  </span>
                </div>

                {/* Arrivée */}
                <div className="text-center sm:text-right">
                  <span className="block text-xl font-black text-slate-900 tracking-tight">{vol.arrivee}</span>
                  <span className="block text-[10px] font-bold text-slate-400 mt-0.5">HND</span>
                </div>
              </div>

              {/* Séparateur vertical pour écrans larges */}
              <div className="hidden sm:block h-12 w-px bg-slate-100 mx-2"></div>

              {/* Bloc Droit : Tarif & Bouton de sélection */}
              <div className="text-center sm:text-right space-y-1.5 min-w-[120px]">
                <span className="block text-2xl font-black text-indigo-600 tracking-tight">{vol.prix}</span>
                <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2 px-4 rounded-xl shadow-3xs cursor-pointer transition-all">
                  Sélectionner
                </button>
                <span className={`block text-[10px] text-slate-400 font-bold ${vol.customMentionStyle || ''}`}>
                  {vol.mention}
                </span>
              </div>
            </div>
          ))}

          {/* Action : Voir plus de vols */}
          <div className="pt-2 text-center">
            <button className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 text-xs font-black cursor-pointer transition-colors">
              Voir plus de vols
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}