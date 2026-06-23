import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { 
  Plane, 
  Clock, 
  Activity, 
  Euro, 
  Filter, 
  Plus, 
  TrendingUp, 
  TrendingDown,
  ArrowRight
} from 'lucide-react';

export default function AdminVols() {
  // --- États pour les données dynamiques de l'API ---
  const [vols, setVols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Chargement des vols au montage
  useEffect(() => {
    let mounted = true;
    api.get('/vols')
      .then(data => {
        if (!mounted) return;
        setVols(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err?.message || "Erreur lors du chargement des vols");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Chargement des vols en temps réel...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  // ==========================================
  // 📊 CALCUL DYNAMIQUE DES KPIs (Zéro Statique)
  // ==========================================
  
  // 1. Nombre de vols prévus aujourd'hui
  const totalVolsAujourdhui = vols.filter(v => {
    const dateVol = new Date(v.departureAt).toDateString();
    const aujourdHui = new Date().toDateString();
    return dateVol === aujourdHui;
  }).length;

  // 2. Nombre de vols en retard (statut 'delayed')
  const volsEnRetard = vols.filter(v => v.status?.toLowerCase() === 'delayed' || v.status?.toLowerCase() === 'en retard').length;

  // 3. Prix moyen des billets sur les vols enregistrés
  const prixMoyen = vols.length > 0 
    ? Math.round(vols.reduce((sum, v) => sum + (v.price || 0), 0) / vols.length) 
    : 0;

  // 4. Nombre de vols programmés/actifs
  const volsPlanifies = vols.filter(v => v.status?.toLowerCase() === 'scheduled' || v.status?.toLowerCase() === 'scheduled').length;

  const kpis = [
    {
      title: "Total Vols aujourd'hui", 
      value: totalVolsAujourdhui.toString(), 
      trend: "+5%", 
      isPositive: true,
      icon: <Plane className="w-5 h-5 text-indigo-600" />, 
      iconBg: "bg-indigo-50"
    },
    {
      title: "Vols en retard", 
      value: volsEnRetard.toString(), 
      trend: volsEnRetard > 0 ? `+${volsEnRetard}` : "Stable", 
      isPositive: volsEnRetard === 0,
      icon: <Clock className="w-5 h-5 text-rose-600" />, 
      iconBg: "bg-rose-50"
    },
    {
      title: "Prix moyen d'un vol", 
      value: `${prixMoyen} €`, 
      trend: "Stable", 
      isPositive: true,
      icon: <Euro className="w-5 h-5 text-emerald-600" />, 
      iconBg: "bg-emerald-50"
    },
    {
      title: "Vols Planifiés", 
      value: volsPlanifies.toString(), 
      trend: "Actifs", 
      isPositive: true,
      icon: <Activity className="w-5 h-5 text-amber-600" />, 
      iconBg: "bg-amber-50"
    }
  ];

  // ==========================================
  // ⏱️ CALCUL DES PROCHAINS DÉPARTS RÉELS
  // ==========================================
  const upcoming = [...vols]
    .filter(v => new Date(v.departureAt) > new Date()) // Seulement les départs futurs
    .sort((a, b) => new Date(a.departureAt) - new Date(b.departureAt)) // Du plus proche au plus lointain
    .slice(0, 5) // On prend les 5 premiers
    .map(v => {
      const depTime = new Date(v.departureAt);
      const diffMs = depTime - new Date();
      const diffMin = Math.round(diffMs / 60000);
      
      let tMinus = `Dans ${diffMin} min`;
      if (diffMin >= 60) {
        const hours = Math.floor(diffMin / 60);
        const mins = diffMin % 60;
        tMinus = `Dans ${hours}h ${mins > 0 ? mins + 'm' : ''}`;
      }

      return {
        time: depTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        id: v.flightNumber,
        origin: v.departureCity || 'N/A',
        destination: v.destination || 'N/A',
        tMinus: tMinus
      };
    });
  return (
    <div className="space-y-6 animate-fade-in p-6">

      {/* 1. EN-TÊTE DE LA PAGE */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Gestion des Vols</h1>
          <p className="text-xs font-semibold text-slate-500 mt-1">Monitorez et gérez l'ensemble des opérations aériennes en temps réel.</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors shadow-sm cursor-pointer">
            <Filter className="w-4 h-4 text-slate-500" />
            Filtrer
          </button>
          <a href="/admin/vols/ajouter" className="flex-1 md:flex-none">
            <button className="w-full flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition-colors shadow-sm cursor-pointer">
              <Plus className="w-4 h-4" />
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
              <span className={`text-[11px] font-bold flex items-center gap-0.5 ${kpi.isPositive ? 'text-emerald-500' : 'text-rose-500'}`}>
                {kpi.isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {kpi.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-semibold text-slate-500 mb-0.5">{kpi.title}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{kpi.value}</h3>
            </div>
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
            <button className="text-indigo-600 text-xs font-bold hover:underline cursor-pointer">Voir tout</button>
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
                {vols.map((flight, i) => (
                  <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                    <td className="px-6 py-5 font-black text-slate-900">{flight.id}</td>
                    <td className="px-6 py-5">
                      <span className="block font-bold">{flight.dest}</span>
                      <span className="block text-[10px] text-slate-400 mt-0.5">{flight.originDest}</span>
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
              <div className="absolute w-64 h-64 border border-indigo-500/20 rounded-full"></div>
              <div className="absolute w-40 h-40 border border-indigo-500/30 rounded-full"></div>
              <div className="absolute w-16 h-16 border border-indigo-500/40 rounded-full bg-indigo-500/10"></div>
              <div className="absolute w-2 h-2 bg-indigo-500 rounded-full"></div>

              {/* Remplacement des glyphes bruts par des composants Lucide positionnés */}
              <div className="absolute top-12 left-16 rotate-45 drop-shadow-[0_0_8px_rgba(129,140,248,0.8)] text-indigo-400">
                <Plane className="w-5 h-5" fill="currentColor" />
              </div>
              <div className="absolute bottom-16 right-12 -rotate-45 drop-shadow-[0_0_8px_rgba(52,211,153,0.8)] text-emerald-400">
                <Plane className="w-5 h-5" fill="currentColor" />
              </div>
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
                  <div className="absolute -left-1.25 top-1.5 w-2 h-2 rounded-full bg-indigo-600 ring-4 ring-white"></div>

                  <div className="flex justify-between items-start gap-4">
                    <div>
                      <h4 className="text-xs font-black text-slate-900">{item.time} — {item.id}</h4>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-slate-500 mt-0.5">
                        <span>{item.origin}</span>
                        <ArrowRight className="w-3 h-3 text-slate-400" />
                        <span>{item.destination}</span>
                      </div>
                    </div>
                    <span className="bg-slate-100 text-slate-600 text-[9px] font-bold px-2 py-1 rounded-md">
                      {item.tMinus}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-6 py-2.5 border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
              Voir le planning complet
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}