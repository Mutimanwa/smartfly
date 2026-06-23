import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function AdminFinances() {
  const [stats, setStats] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Chargement des données financières
   */
useEffect(() => {
  let mounted = true;

  const fetchFinancialData = async () => {
    try {
      // Appel direct à notre nouvel endpoint consolidé
      const data = await api.get('/stats/finances');

      if (!mounted) return;
      // data contient à la fois les { kpis, transactions } calculés dynamiquement
      setStats(data.kpis);
      setTransactions(data.transactions);
    } catch (err) {
      if (!mounted) return;
      setError(err?.message || "Erreur lors du chargement des données financières");
    } finally {
      if (!mounted) return;
      setLoading(false);
    }
  };

  fetchFinancialData();
  return () => { mounted = false; };
}, []);

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Analyse des flux en cours...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  // Données pour le graphique mensuel (simulées car non fournies par le backend actuellement)
  const chartData = [
    { month: "Jan", vols: 45, sejours: 25 },
    { month: "Feb", vols: 55, sejours: 35 },
    { month: "Mar", vols: 40, sejours: 60 },
    { month: "Apr", vols: 65, sejours: 30 },
    { month: "May", vols: 75, sejours: 45 },
    { month: "Jun", vols: 85, sejours: 55, active: true },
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

      {/* 2. CARTES KPIs (Données issues de statsController) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats?.kpis.map((kpi, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between p-5">
            <div className="flex justify-between items-start">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${kpi.iconBg}`}>
                {kpi.icon}
              </div>
              <span className={`text-[11px] font-bold ${kpi.trendColor}`}>
                {kpi.trend}
              </span>
            </div>
            <div className="mt-4">
              <p className="text-[11px] font-bold text-slate-400">{kpi.title}</p>
              <h3 className="text-xl font-black text-slate-900 mt-1">{kpi.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* 3. GRAPHIQUE CENTRAL : Analyse des Revenus Mensuels (Statique pour le moment) */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h2 className="text-sm font-black text-slate-900">Analyse des Revenus Mensuels</h2>
            <p className="text-[11px] font-semibold text-slate-400 mt-1">Comparaison entre les réservations de vols et de séjours (Valeurs Indicatives)</p>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 text-[11px] font-bold text-slate-600">
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-indigo-600"></span> Vols</div>
              <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span> Séjours</div>
            </div>
          </div>
        </div>

        <div className="h-64 flex items-end justify-between gap-2 border-b border-slate-100 pb-2 relative">
          <div className="absolute w-full flex flex-col justify-between h-full top-0 left-0 pointer-events-none opacity-20">
            <div className="border-t border-slate-200 w-full h-1/4"></div>
            <div className="border-t border-slate-200 w-full h-1/4"></div>
            <div className="border-t border-slate-200 w-full h-1/4"></div>
            <div className="border-t border-slate-200 w-full h-1/4"></div>
          </div>

          {chartData.map((data, i) => (
            <div key={i} className="flex flex-col items-center flex-1 z-10 group">
              <div className="flex items-end justify-center gap-1 w-full h-56">
                <div className="w-4 md:w-6 bg-indigo-600 rounded-t-sm transition-all duration-300 group-hover:opacity-80" style={{ height: `${data.vols}%` }}></div>
                <div className="w-4 md:w-6 bg-emerald-400 rounded-t-sm transition-all duration-300 group-hover:opacity-80" style={{ height: `${data.sejours}%` }}></div>
              </div>
              <span className={`text-[11px] mt-3 font-bold ${data.active ? 'text-indigo-600' : 'text-slate-500'}`}>{data.month}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4. TABLEAU DES TRANSACTIONS RÉCENTES (Réelles) */}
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
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
              {transactions.map((tr) => (
                <tr key={tr._id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="px-6 py-5 font-black text-indigo-600">#{tr._id.slice(-6).toUpperCase()}</td>
                  <td className="px-6 py-5 flex items-center gap-3">
                    <div className="w-7 h-7 bg-slate-100 rounded-full flex items-center justify-center text-[10px] font-black text-slate-600 uppercase">
                      {(tr.user?.nom || 'U').slice(0, 1)}
                    </div>
                    <div>
                      <span className="font-semibold text-slate-900 block">{tr.user?.nom} {tr.user?.prenom}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="flex items-center gap-1.5 font-semibold uppercase">
                      {tr.type === 'vol' ? '✈️ Vol' : '🛏️ Séjour'}
                    </span>
                  </td>
                  <td className="px-6 py-5 font-black text-slate-900">{(tr.total || 0).toLocaleString()} €</td>
                  <td className="px-6 py-5 text-slate-500">{new Date(tr.createdAt).toLocaleDateString('fr-FR')}</td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black tracking-wide ${tr.status === 'Confirme' ? 'bg-emerald-50 text-emerald-600' :
                        tr.status === 'Annule' ? 'bg-rose-50 text-rose-600' :
                          'bg-indigo-50 text-indigo-600'
                      }`}>
                      {tr.status}
                    </span>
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