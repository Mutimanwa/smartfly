import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { 
  Banknote, 
  Calendar, 
  Users, 
  Bed, 
  Plane, 
  Map, 
  TrendingUp, 
  TrendingDown, 
  Award,
  Clock,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

/**
 * Fonction utilitaire de mapping pour remplacer dynamiquement les émojis 
 * envoyés par l'API backend par des icônes épurées de Lucide React.
 */
const renderIcon = (iconName, className = "w-5 h-5") => {
  switch (iconName) {
    case '💶':
      return <Banknote className={className} />;
    case '📅':
      return <Calendar className={className} />;
    case '👥':
      return <Users className={className} />;
    case '🛏️':
      return <Bed className={className} />;
    case '✈️':
      return <Plane className={className} />;
    case '🗺️':
      return <Map className={className} />;
    default:
      return <AlertCircle className={className} />;
  }
};

export default function AdminDashboard() {
  // --- Données du tableau de bord (chargées via API) ---
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Chargement des statistiques au montage du composant
  useEffect(() => {
    let mounted = true;
    api.get('/stats/admin')
      .then(data => {
        if (!mounted) return;
        setStats(data);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err?.message || "Erreur lors de la récupération des stats");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  // Remplacement des émojis par des chaînes repères pour les icônes Lucide
  const alertes = [
    { id: 1, title: "AF1240 – Paris (CDG)", desc: "Départ imminent (45 min)", status: "URGENT", color: "border-rose-500", icon: "✈️" },
    { id: 2, title: "Ritz Carlton – Dubaï", desc: "Check-in : 5 clients (Aujourd'hui)", status: "OK", color: "border-emerald-500", icon: "🛏️" },
    { id: 3, title: "QR004 – Doha", desc: "Arrivée prévue à 18h30", status: "NONE", color: "border-indigo-500", icon: "✈️" },
    { id: 4, title: "Circuit Safari – Kenya", desc: "Briefing guide J-1", status: "NONE", color: "border-indigo-500", icon: "🗺️" }
  ];

  const vipClients = [
    { name: "Thomas Shelby", role: "Membre Platinum depuis 2020", pts: "12.4k pts", status: "Actif" },
    { name: "Elena Gilbert", role: "Membre Gold depuis 2022", pts: "8.2k pts", status: "Actif" },
    { name: "Bruce Wayne", role: "Membre Platinum depuis 2018", pts: "45.0k pts", status: "Actif" }
  ];

  if (loading) {
    return (
      <div className="p-8 flex items-center gap-3 text-slate-400 font-bold font-sans animate-pulse">
        <svg className="animate-spin h-5 w-5 text-indigo-600" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
        Chargement du Dashboard Administrateur...
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 m-6 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl font-semibold text-sm flex items-center gap-2">
        <AlertCircle className="w-5 h-5 text-rose-500" />
        <span>{error}</span>
      </div>
    );
  }

  // Extraction des données de l'API avec valeurs par défaut
  const kpis = stats?.kpis || [];
  const latestReservations = stats?.latestReservations || [];

  return (
    <div className="space-y-6 animate-fade-in p-6 bg-slate-50/50 min-h-screen">
      
      {/* En-tête de page de gestion */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Vue d'ensemble</h1>
          <p className="text-xs font-semibold text-slate-400">Pilotez l'activité globale et les réservations de SmartFly.</p>
        </div>
      </div>

      {/* 1. LIGNE DES KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => {
          const isTrendPositive = !kpi.trend.includes('-');
          return (
            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-32 hover:shadow-md transition-all duration-200">
              <div className="flex justify-between items-start">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${kpi.iconBg}`}>
                  {renderIcon(kpi.icon, "w-5 h-5")}
                </div>
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-lg flex items-center gap-1 ${
                  isTrendPositive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"
                }`}>
                  {isTrendPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  {kpi.trend.replace(' ↗', '').replace(' ↘', '')}
                </span>
              </div>
              <div>
                <p className="text-[11px] font-bold text-slate-400 mt-2 uppercase tracking-wider">{kpi.title}</p>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{kpi.value}</h3>
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. GRILLE CENTRALE : Graphique & Alertes */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Évolution des Ventes */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-lg font-black text-slate-900">Évolution des Ventes</h2>
              <p className="text-xs font-semibold text-slate-400">Performances sur les 6 derniers mois</p>
            </div>
            <span className="px-3 py-1 bg-slate-50 text-slate-500 text-[10px] font-bold rounded-lg border border-slate-100">Semestre Actuel</span>
          </div>

          {/* Zone de graphique SVG fluide */}
          <div className="flex-1 w-full flex flex-col justify-end relative h-48 border-b border-slate-100 pb-2 min-h-[190px]">
            <svg viewBox="0 0 500 150" className="w-full h-full overflow-visible" preserveAspectRatio="none">
              <path
                d="M 0,120 C 100,110 150,70 250,90 C 350,110 400,20 480,40"
                fill="none"
                stroke="#4F46E5"
                strokeWidth="4"
                strokeLinecap="round"
              />
              <circle cx="150" cy="85" r="5" fill="#4F46E5" className="ring-4 ring-indigo-100" />
              <circle cx="400" cy="50" r="5" fill="#4F46E5" className="ring-4 ring-indigo-100" />
            </svg>
            <div className="absolute bottom-0 w-full flex justify-between text-[10px] font-bold text-slate-400 pt-2 translate-y-full">
              <span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span>
            </div>
          </div>
        </div>

        {/* Vols & Séjours Critiques */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-black text-slate-900 mb-4">Vols &amp; Séjours Critiques</h2>
          <div className="space-y-3.5 flex-1 overflow-y-auto max-h-[260px] pr-1">
            {alertes.map((alerte) => (
              <div key={alerte.id} className={`p-3 bg-slate-50/60 border-l-4 rounded-r-xl border-y border-r border-slate-100 flex items-start gap-3 ${alerte.color}`}>
                <div className="p-2 bg-white border border-slate-100 text-slate-700 rounded-lg shadow-sm shrink-0">
                  {renderIcon(alerte.icon, "w-4 h-4 text-slate-600")}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-900 truncate">{alerte.title}</h4>
                    {alerte.status === "URGENT" && (
                      <span className="bg-rose-50 text-rose-600 px-1.5 py-0.5 rounded text-[8px] font-black tracking-wider uppercase flex items-center gap-0.5 shrink-0 animate-pulse">
                        <Clock className="w-2 h-2" /> Urgent
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] font-medium text-slate-400 truncate mt-0.5">{alerte.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. LIGNE DU BAS : Dernières Réservations & Clients VIP */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Module Dernières Réservations Dynamiques */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-black text-slate-900 mb-4">Dernières Réservations</h2>
          <div className="flex-1 overflow-x-auto">
            {latestReservations.length === 0 ? (
              <p className="text-xs text-slate-400 font-semibold py-4">Aucune réservation récente disponible.</p>
            ) : (
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-100 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="pb-3">Client</th>
                    <th className="pb-3">Type / Destination</th>
                    <th className="pb-3 text-right">Montant</th>
                    <th className="pb-3 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50 text-xs">
                  {latestReservations.map((res, i) => (
                    <tr key={i} className="hover:bg-slate-50/40 transition-colors">
                      <td className="py-3.5 font-bold text-slate-800">{res.client}</td>
                      <td className="py-3.5">
                        <div className="flex items-center gap-2">
                          <span className={`p-1.5 rounded-lg text-[10px] font-bold flex items-center justify-center ${res.typeColor}`}>
                            {renderIcon(res.typeIcon, "w-3.5 h-3.5")}
                          </span>
                          <span className="font-semibold text-slate-600">{res.dest}</span>
                        </div>
                      </td>
                      <td className="py-3.5 text-right font-black text-slate-900">{res.price}</td>
                      <td className="py-3.5 text-right">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wide ${
                          res.status === 'confirmed' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
                        }`}>
                          {res.status === 'confirmed' ? <CheckCircle2 className="w-2.5 h-2.5" /> : <Clock className="w-2.5 h-2.5" />}
                          {res.status === 'confirmed' ? 'Confirmé' : 'En attente'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Module Clients VIP */}
        <div className="bg-white border border-slate-100 rounded-2xl shadow-sm p-6 flex flex-col">
          <h2 className="text-lg font-black text-slate-900 mb-5">Clients VIP</h2>
          <div className="space-y-4.5 flex-1">
            {vipClients.map((vip, i) => (
              <div key={i} className="flex items-center justify-between border-b border-slate-50 pb-3 last:border-none last:pb-0">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <div className="w-9 h-9 bg-slate-100 border border-slate-200 rounded-full flex items-center justify-center text-slate-500 font-bold text-xs uppercase">
                      {vip.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="absolute -bottom-1 -right-1 bg-indigo-600 text-white border border-white rounded-full p-0.5 shadow-sm">
                      <Award className="w-2.5 h-2.5" />
                    </span>
                  </div>
                  <div>
                    <h4 className="text-xs font-black text-slate-900">{vip.name}</h4>
                    <p className="text-[9px] text-slate-400 font-semibold">{vip.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-indigo-600">{vip.pts}</p>
                  <span className="inline-block text-[9px] text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded font-bold">
                    {vip.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-5 py-2.5 bg-slate-50 border border-slate-100 hover:bg-slate-100/70 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer">
            Voir tous les clients
          </button>
        </div>

      </div>

    </div>
  );
}