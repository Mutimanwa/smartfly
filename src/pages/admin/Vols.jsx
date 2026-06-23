import { useEffect, useState } from 'react'
import { api } from '../../services/api'

export default function AdminVols() {
  // --- Données simulées pour les KPIs ---
  const kpis = [
    {
      title: "Total Vols aujourd'hui", value: "142", trend: "+5% ↗", trendColor: "text-emerald-500",
      icon: <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,
      iconBg: "bg-indigo-50"
    },
    {
      title: "Vols en retard", value: "8", trend: "-2 ↘", trendColor: "text-rose-500",
      icon: <svg className="w-5 h-5 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>,
      iconBg: "bg-rose-50"
    },
    {
      title: "Sièges occupés (moy.)", value: "84.2%", trend: "↗", trendColor: "text-emerald-500",
      icon: <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>,
      iconBg: "bg-emerald-50",
      isChart: true
    },
    {
      title: "Revenus du jour", value: "42,850 €", trend: "+12%", trendColor: "text-emerald-500",
      icon: <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>,
      iconBg: "bg-indigo-50"
    }
  ];

  // --- Vols chargés depuis l'API ---
  const [flights, setFlights] = useState([])
  const [loading, setLoading] = useState(true)

  /**
   * Récupère la liste des vols au chargement
   */
  useEffect(() => {
    let mounted = true
    api.get('/vols')
      .then(data => {
        if (!mounted) return
        // Mapping des données backend vers le format d'affichage du frontend
        const mapped = (data || []).map(v => ({
          id: v.flightNumber || v._id,
          dest: v.destination || '',
          country: v.origin ? `${v.origin} ➔ ${v.destination}` : v.destination || '',
          airline: v.airline || 'Compagnie inconnue',
          logo: (v.airline || '??').slice(0, 2).toUpperCase(),
          time: v.departureAt && v.arrivalAt
            ? `${new Date(v.departureAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} — ${new Date(v.arrivalAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
            : '--:--',
          delayInfo: v.status || 'On Time',
          delayColor: v.status && String(v.status).toLowerCase().includes('delay') ? 'text-rose-500' : 'text-emerald-500',
          gate: v.gate || '-',
          status: v.status || 'scheduled',
          statusClass: v.status && String(v.status).toLowerCase().includes('delay')
            ? 'bg-rose-50 text-rose-600 border border-rose-100'
            : 'bg-emerald-50 text-emerald-600 border border-emerald-100'
        }))
        setFlights(mapped)
      })
      .catch(() => setFlights([]))
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => { mounted = false }
  }, [])

  // --- Données pour les prochains départs ---
  const upcoming = [
    { time: "14:20", id: "DL452", route: "Paris (CDG) ➔ Los Angeles (LAX)", tMinus: "H-1" },
    { time: "15:10", id: "LH124", route: "Paris (CDG) ➔ Munich (MUC)", tMinus: "H-2" },
    { time: "16:05", id: "BA302", route: "Paris (CDG) ➔ London (LHR)", tMinus: "H-3" }
  ];

  return (
    <div className="space-y-6 animate-fade-in p-6">

      {/* 1. EN-TÊTE DE LA PAGE */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Gestion des Vols</h1>
          <p className="text-xs font-semibold text-slate-500 mt-1">Monitorez et gérez l'ensemble des opérations aériennes en temps réel.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"></path></svg>
            Filtrer
          </button>
          <a href="/admin/vols/ajouter">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition-colors shadow-sm">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
              Ajouter un vol
            </button>
          </a>

        </div>
      </div>

      {/* 2. CARTES KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-32 relative overflow-hidden">
            <div className="flex justify-between items-start">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.iconBg}`}>
                {kpi.icon}
              </div>
              <span className={`text-[11px] font-bold ${kpi.trendColor}`}>
                {kpi.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-semibold text-slate-500 mb-0.5">{kpi.title}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{kpi.value}</h3>
            </div>
            {/* Petit graphique décoratif pour "Sièges occupés" */}
            {kpi.isChart && (
              <svg className="absolute bottom-4 right-4 w-16 h-8 text-emerald-400 opacity-50" viewBox="0 0 100 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 25 Q 20 5, 40 15 T 75 5 T 95 10" />
              </svg>
            )}
          </div>
        ))}
      </div>

      {/* 3. CONTENU PRINCIPAL (Tableau 2/3 + Widgets 1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* COLONNE GAUCHE : Mouvements Aériens */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h2 className="text-lg font-black text-slate-900">Mouvements Aériens</h2>
            <button className="text-indigo-600 text-xs font-bold hover:underline">Voir tout</button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                  <th className="px-6 py-4">Vol</th>
                  <th className="px-6 py-4">Destination</th>
                  <th className="px-6 py-4">Compagnie</th>
                  <th className="px-6 py-4">Départ / Arrivée</th>
                  <th className="px-6 py-4 text-center">Porte</th>
                  <th className="px-6 py-4 text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50 text-xs text-slate-800">
                {flights.map((flight, i) => (
                  <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                    <td className="px-6 py-5 font-black text-slate-900">{flight.id}</td>
                    <td className="px-6 py-5">
                      <span className="block font-bold">{flight.dest}</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{flight.country}</span>
                    </td>
                    <td className="px-6 py-5 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-slate-200 bg-slate-50 flex items-center justify-center text-[10px] font-black text-slate-600">
                        {flight.logo}
                      </div>
                      <span className="font-semibold">{flight.airline}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="block font-bold">{flight.time}</span>
                      <span className={`block text-[10px] font-semibold mt-0.5 ${flight.delayColor}`}>{flight.delayInfo}</span>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className="inline-block px-3 py-1.5 bg-slate-100 rounded-lg font-mono font-bold text-slate-700 text-sm">
                        {flight.gate}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold ${flight.statusClass}`}>
                        {flight.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* COLONNE DROITE : Widgets (Tracker & Départs) */}
        <div className="space-y-6">

          {/* Widget 1 : Live Tracker */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-black text-slate-900">Live Tracker</h2>
              <span className="bg-emerald-50 text-emerald-600 px-2.5 py-0.5 rounded-md text-[9px] font-black uppercase tracking-wider">Live</span>
            </div>

            {/* Carte Radar stylisée */}
            <div className="w-full h-48 bg-[#090E17] rounded-xl relative overflow-hidden flex items-center justify-center">
              {/* Cercles radar */}
              <div className="absolute w-64 h-64 border border-indigo-500/20 rounded-full"></div>
              <div className="absolute w-40 h-40 border border-indigo-500/30 rounded-full"></div>
              <div className="absolute w-16 h-16 border border-indigo-500/40 rounded-full bg-indigo-500/10"></div>
              <div className="absolute w-2 h-2 bg-indigo-500 rounded-full"></div>

              {/* Avions */}
              <svg className="absolute top-12 left-16 w-5 h-5 text-indigo-400 rotate-45 drop-shadow-[0_0_8px_rgba(129,140,248,0.8)]" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
              <svg className="absolute bottom-16 right-12 w-5 h-5 text-emerald-400 -rotate-45 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)]" fill="currentColor" viewBox="0 0 20 20"><path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z"></path></svg>
            </div>

            {/* Barre de progression */}
            <div className="mt-5">
              <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-2">
                <span>Vols en vol</span>
                <span className="text-slate-900 font-black">24 vols</span>
              </div>
              <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-indigo-600 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>
          </div>

          {/* Widget 2 : Prochains Départs */}
          <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
            <h2 className="text-lg font-black text-slate-900 mb-6">Prochains Départs</h2>

            <div className="relative border-l-2 border-slate-100 ml-2 space-y-6">
              {upcoming.map((item, i) => (
                <div key={i} className="relative pl-6">
                  {/* Point sur la timeline */}
                  <div className="absolute -left-1.25 top-1.5 w-2 h-2 rounded-full bg-indigo-600 ring-4 ring-white"></div>

                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-xs font-black text-slate-900">{item.time} — {item.id}</h4>
                      <p className="text-[10px] font-semibold text-slate-500 mt-0.5">{item.route}</p>
                    </div>
                    <span className="bg-slate-100 text-slate-600 text-[9px] font-bold px-2 py-1 rounded-md">
                      {item.tMinus}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-2.5 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors">
              Voir le planning complet
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}