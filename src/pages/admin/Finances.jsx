import React from 'react';

export default function AdminFinances() {
  // --- Données simulées pour les KPIs ---
  const kpis = [
    { 
      title: "Revenu Total", 
      value: "128,450.00 €", 
      trend: "↗ +12.5%", 
      trendColor: "text-emerald-500", 
      icon: (
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"></path></svg>
      ), 
      iconBg: "bg-indigo-50",
      bars: [30, 40, 35, 50, 70],
      barColor: "bg-indigo-600"
    },
    { 
      title: "Bénéfice Net", 
      value: "42,120.00 €", 
      trend: "↗ +8.2%", 
      trendColor: "text-emerald-500", 
      icon: (
        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
      ), 
      iconBg: "bg-emerald-50",
      bars: [20, 30, 45, 40, 80],
      barColor: "bg-emerald-600"
    },
    { 
      title: "Panier Moyen", 
      value: "1,245.00 €", 
      trend: "↘ -2.4%", 
      trendColor: "text-rose-500", 
      icon: (
        <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
      ), 
      iconBg: "bg-rose-50",
      bars: [60, 50, 50, 55, 45],
      barColor: "bg-rose-600"
    },
    { 
      title: "Taux de Croissance", 
      value: "22.4 %", 
      trend: "↗ +5.7%", 
      trendColor: "text-emerald-500", 
      icon: (
        <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
      ), 
      iconBg: "bg-indigo-50",
      bars: [25, 30, 40, 35, 60],
      barColor: "bg-indigo-600"
    }
  ];

  // --- Données pour le graphique mensuel ---
  const chartData = [
    { month: "Jan", vols: 45, sejours: 25 },
    { month: "Feb", vols: 55, sejours: 35 },
    { month: "Mar", vols: 40, sejours: 60 },
    { month: "Apr", vols: 65, sejours: 30 },
    { month: "May", vols: 75, sejours: 45 },
    { month: "Jun", vols: 85, sejours: 55, active: true },
  ];

  // --- Données pour la table des transactions ---
  const transactions = [
    { id: "#TR-84920", client: "Alice Ludjwa", initials: "AL", type: "Vol", typeIcon: "✈️", amount: "845.00 €", date: "14 Juin 2024", status: "PAYÉ", statusClass: "bg-emerald-50 text-emerald-600" },
    { id: "#TR-84921", client: "Julien Suku", initials: "JS", type: "Séjour", typeIcon: "🛏️", amount: "2,450.00 €", date: "14 Juin 2024", status: "EN ATTENTE", statusClass: "bg-indigo-50 text-indigo-600" },
    { id: "#TR-84922", client: "Sophie Riziki", initials: "SR", type: "Vol", typeIcon: "✈️", amount: "1,120.00 €", date: "13 Juin 2024", status: "PAYÉ", statusClass: "bg-emerald-50 text-emerald-600" },
    { id: "#TR-84923", client: "David Bernard", initials: "DB", type: "Séjour", typeIcon: "🛏️", amount: "530.00 €", date: "13 Juin 2024", status: "REMBOURSÉ", statusClass: "bg-rose-50 text-rose-600" }
  ];

  return (
    <div className="space-y-6 animate-fade-in p-6">
      
      {/* 1. EN-TÊTE DE LA PAGE */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            Dashboard &gt; <span className="text-indigo-600">Finances</span>
          </p>
          <h1 className="text-2xl font-black text-slate-900 mt-1">Gestion des Finances</h1>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
            Filtrer
          </button>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Exporter le rapport
          </button>
        </div>
      </div>

      {/* 2. CARTES KPIs (Avec mini-graphiques en bas) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between">
            <div className="p-5 pb-0">
              <div className="flex justify-between items-start">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.iconBg}`}>
                  {kpi.icon}
                </div>
                <span className={`text-[11px] font-bold ${kpi.trendColor}`}>
                  {kpi.trend}
                </span>
              </div>
              <p className="text-[11px] font-bold text-slate-400 mt-4">{kpi.title}</p>
              <h3 className="text-xl font-black text-slate-900 mt-1">{kpi.value}</h3>
            </div>
            {/* Mini bar chart en bas de la carte */}
            <div className="flex items-end gap-1 px-5 pt-4 pb-4 h-16 mt-2">
              {kpi.bars.map((height, i) => (
                <div 
                  key={i} 
                  className={`w-full rounded-t-sm ${kpi.barColor} ${i === kpi.bars.length - 1 ? 'opacity-100' : 'opacity-20'}`} 
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* 3. GRAPHIQUE CENTRAL : Analyse des Revenus Mensuels */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-sm font-black text-slate-900">Analyse des Revenus Mensuels</h2>
            <p className="text-[11px] font-semibold text-slate-400 mt-1">Comparaison entre les réservations de vols et de séjours</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> Vols</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Séjours</div>
            </div>
            <select className="bg-slate-50 border border-slate-200 text-slate-700 text-[11px] font-bold rounded-lg px-3 py-1.5 outline-none cursor-pointer">
              <option>Derniers 12 mois</option>
              <option>Derniers 6 mois</option>
              <option>Cette année</option>
            </select>
          </div>
        </div>

        {/* Diagramme à barres (CSS Flexbox) */}
        <div className="h-64 flex items-end justify-between gap-2 border-b border-slate-100 pb-2 relative">
          {/* Lignes de repères en fond (Optionnel mais joli) */}
          <div className="absolute w-full flex flex-col justify-between h-full top-0 left-0 pointer-events-none opacity-20">
            <div className="border-t border-slate-200 w-full h-1/4"></div>
            <div className="border-t border-slate-200 w-full h-1/4"></div>
            <div className="border-t border-slate-200 w-full h-1/4"></div>
            <div className="border-t border-slate-200 w-full h-1/4"></div>
          </div>
          
          {chartData.map((data, i) => (
            <div key={i} className="flex flex-col items-center flex-1 z-10 group">
              <div className="flex items-end justify-center gap-1 w-full h-56">
                {/* Barre Vols */}
                <div className="w-4 md:w-6 bg-indigo-600 rounded-t-sm transition-all duration-300 group-hover:opacity-80" style={{ height: `${data.vols}%` }}></div>
                {/* Barre Séjours */}
                <div className="w-4 md:w-6 bg-emerald-400 rounded-t-sm transition-all duration-300 group-hover:opacity-80" style={{ height: `${data.sejours}%` }}></div>
              </div>
              <span className={`text-[11px] mt-3 font-bold ${data.active ? 'text-indigo-600' : 'text-slate-500'}`}>{data.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. TABLEAU DES TRANSACTIONS RÉCENTES */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div className="p-6 flex justify-between items-center">
          <h2 className="text-sm font-black text-slate-900">Transactions Récentes</h2>
          <button className="text-slate-400 hover:text-slate-600">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM16 12a2 2 0 100-4 2 2 0 000 4z"></path></svg>
          </button>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-y border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">ID Transaction</th>
                <th className="px-6 py-4">Client</th>
                <th className="px-6 py-4">Type</th>
                <th className="px-6 py-4">Montant</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Statut</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {transactions.map((tr, i) => (
                <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                  <td className="px-6 py-5 font-black text-indigo-600">{tr.id}</td>
                  <td className="px-6 py-5 flex items-center gap-3">
                    <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-black text-slate-600">
                      {tr.initials}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">{tr.client}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="flex items-center gap-1.5 font-semibold">
                      {tr.typeIcon} {tr.type}
                    </span>
                  </td>
                  <td className="px-6 py-5 font-black text-slate-900">{tr.amount}</td>
                  <td className="px-6 py-5 text-slate-500">{tr.date}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black tracking-wide ${tr.statusClass}`}>
                      {tr.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <button className="text-slate-400 hover:text-indigo-600 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="p-4 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500 font-semibold">
          <p>Affichage de 1-4 sur 128 transactions</p>
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50">&lt;</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-indigo-600 text-white font-black shadow-sm">1</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700">2</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700">3</button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50">&gt;</button>
          </div>
        </div>
      </div>

    </div>
  );
}