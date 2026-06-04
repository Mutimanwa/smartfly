export default function AdminDashboard() {
  // --- Données simulées pour le tableau de bord ---
  
  const kpis = [
    { title: "Chiffre d'Affaires Mensuel", value: "142,500 €", trend: "+12.5% ↗", trendColor: "text-emerald-500", icon: "💶", iconBg: "bg-indigo-50 text-indigo-600" },
    { title: "Réservations Actives", value: "842", trend: "+4.2% ↗", trendColor: "text-emerald-500", icon: "📅", iconBg: "bg-emerald-50 text-emerald-600" },
    { title: "Nouveaux Clients", value: "124", trend: "+28% ↗", trendColor: "text-rose-500", icon: "👥", iconBg: "bg-rose-50 text-rose-600" },
    { title: "Taux d'Occupation", value: "92%", trend: "-2.1% ↘", trendColor: "text-slate-500", icon: "🛏️", iconBg: "bg-slate-50 text-slate-600" }
  ];

  const alertes = [
    { id: 1, title: "AF1240 – Paris (CDG)", desc: "Départ imminent (45 min)", status: "URGENT", color: "border-rose-500", icon: "✈️" },
    { id: 2, title: "Ritz Carlton – Dubaï", desc: "Check-in : 5 clients (Aujourd'hui)", status: "OK", color: "border-emerald-500", icon: "🛏️" },
    { id: 3, title: "QR004 – Doha", desc: "Arrivée prévue à 18h30", status: "NONE", color: "border-indigo-500", icon: "✈️" },
    { id: 4, title: "Circuit Safari – Kenya", desc: "Briefing guide J-1", status: "NONE", color: "border-indigo-500", icon: "🗺️" }
  ];

  const reservations = [
    { client: "Alice Martin", type: "VOL", typeIcon: "✈️", typeColor: "bg-indigo-50 text-indigo-600", dest: "New York (JFK)", montant: "2,450 €", statut: "Payé", statutColor: "bg-emerald-50 text-emerald-600" },
    { client: "Marc Lefebvre", type: "HÔTEL", typeIcon: "🛏️", typeColor: "bg-rose-50 text-rose-600", dest: "Maldives (Male)", montant: "5,120 €", statut: "En attente", statutColor: "bg-blue-50 text-blue-600" },
    { client: "Sophie Morel", type: "VOL", typeIcon: "✈️", typeColor: "bg-indigo-50 text-indigo-600", dest: "Tokyo (NRT)", montant: "1,890 €", statut: "Annulé", statutColor: "bg-rose-50 text-rose-600" }
  ];

  const vipClients = [
    { name: "Thomas Shelby", role: "Membre Platinum depuis 2020", pts: "12.4k pts", status: "Actif" },
    { name: "Elena Gilbert", role: "Membre Gold depuis 2022", pts: "8.2k pts", status: "Actif" },
    { name: "Bruce Wayne", role: "Membre Platinum depuis 2018", pts: "45.0k pts", status: "Actif" }
  ];

  return (
    <div className="space-y-6 animate-fade-in p-6">
      
      {/* 1. LIGNE DES KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${kpi.iconBg}`}>
                {kpi.icon}
              </div>
              <span className={`text-xs font-bold ${kpi.trendColor}`}>
                {kpi.trend}
              </span>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-400 mt-2">{kpi.title}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 2. GRILLE CENTRALE : Graphique & Alertes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Évolution des Ventes (Graphique simulé) */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-black text-slate-900">Évolution des Ventes</h2>
              <p className="text-xs font-semibold text-slate-400">Performances sur les 6 derniers mois</p>
            </div>
            <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-lg">Derniers 6 mois</span>
          </div>
          
          {/* Zone de graphique avec courbe SVG stylisée */}
          <div className="flex-1 w-full flex flex-col justify-end relative h-48 border-b border-slate-100 pb-2">
            <svg viewBox="0 0 500 150" className="w-full h-full preserve-3d overflow-visible" preserveAspectRatio="none">
              <path 
                d="M 0,120 C 100,110 150,70 250,90 C 350,110 400,20 480,40" 
                fill="none" 
                stroke="#4F46E5" 
                strokeWidth="4" 
                strokeLinecap="round" 
              />
              <circle cx="150" cy="85" r="4" fill="#4F46E5" className="shadow-sm" />
              <circle cx="400" cy="50" r="4" fill="#4F46E5" className="shadow-sm" />
            </svg>
            <div className="absolute bottom-0 w-full flex justify-between text-[10px] font-bold text-slate-400 pt-2 translate-y-full">
              <span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span>
            </div>
          </div>
        </div>

        {/* Vols & Séjours Critiques */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-black text-slate-900 mb-5">Vols &amp; Séjours Critiques</h2>
          <div className="space-y-4 flex-1">
            {alertes.map((alerte) => (
              <div key={alerte.id} className={`bg-slate-50 border-l-4 ${alerte.color} p-3 rounded-r-xl flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <span className="text-lg">{alerte.icon}</span>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">{alerte.title}</h4>
                    <p className="text-[10px] text-slate-500 font-semibold">{alerte.desc}</p>
                  </div>
                </div>
                {alerte.status === "URGENT" && (
                  <span className="bg-rose-600 text-white text-[9px] font-black px-2 py-1 rounded-md uppercase">Urgent</span>
                )}
                {alerte.status === "OK" && (
                  <span className="text-emerald-500 text-lg">✓</span>
                )}
              </div>
            ))}
          </div>
          <button className="w-full mt-4 py-2 border border-slate-200 text-indigo-600 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors">
            Voir tout le planning
          </button>
        </div>

      </div>

      {/* 3. GRILLE BASSE : Réservations & VIPs */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Dernières Réservations */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h2 className="text-lg font-black text-slate-900">Dernières Réservations</h2>
            <button className="text-indigo-600 text-xs font-bold hover:underline">Tout voir ➔</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  <th className="px-6 py-3">Client</th>
                  <th className="px-6 py-3">Type</th>
                  <th className="px-6 py-3">Destination</th>
                  <th className="px-6 py-3">Montant</th>
                  <th className="px-6 py-3">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs text-slate-700">
                {reservations.map((res, i) => (
                  <tr key={i} className="hover:bg-slate-50/30 transition-colors">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-200 rounded-full flex-shrink-0" />
                      <span className="font-black text-slate-900">{res.client}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-[10px] font-black uppercase flex items-center w-fit gap-1 ${res.typeColor}`}>
                        {res.typeIcon} {res.type}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-semibold">{res.dest}</td>
                    <td className="px-6 py-4 font-black">{res.montant}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${res.statutColor}`}>
                        {res.statut}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Clients VIP */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-black text-slate-900 mb-5">Clients VIP</h2>
          <div className="space-y-5 flex-1">
            {vipClients.map((vip, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-10 h-10 bg-slate-200 rounded-full" />
                    <span className="absolute -bottom-1 -right-1 bg-indigo-600 text-white text-[8px] w-4 h-4 flex items-center justify-center rounded-full border-2 border-white">★</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">{vip.name}</h4>
                    <p className="text-[9px] text-slate-400 font-semibold">{vip.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-indigo-600">{vip.pts}</p>
                  <p className="text-[9px] text-emerald-500 font-bold">Statut : {vip.status}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2.5 bg-slate-100 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-200 transition-colors">
            Consulter le fichier clients
          </button>
        </div>

      </div>
    </div>
  );
}