import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { 
  Plane, 
  Hotel, 
  Eye, 
  Download, 
  ClipboardList, 
  Clock, 
  CheckCircle2, 
  Euro, 
  Filter,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal
} from 'lucide-react';

export default function Reservations() {
  // --- États pour les données de l'API ---
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Chargement initial des réservations
   */
  useEffect(() => {
    let mounted = true;
    api.get('/reservations/admin')
      .then(data => {
        if (!mounted) return;
        setReservations(Array.isArray(data) ? data : []);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err?.message || "Erreur lors du chargement des réservations");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  /**
   * Met à jour le statut d'une réservation (Confirme, En attente, Annule)
   */
  const updateStatus = async (id, newStatus) => {
    try {
      await api.patch(`/reservations/${id}/status`, { status: newStatus });
      setReservations(prev => prev.map(res =>
        res._id === id ? { ...res, status: newStatus } : res
      ));
    } catch (err) {
      alert("Erreur lors de la mise à jour du statut : " + err.message);
    }
  };

  if (loading) {
    return <div className="p-8 text-slate-400 font-bold font-sans animate-pulse">Chargement des dossiers...</div>;
  }
  if (error) {
    return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;
  }


  // ==========================================
// 📊 CALCUL DYNAMIQUE DES KPIs (Zéro Statique)
// ==========================================

// 1. Nombre total de réservations enregistrées
const totalReservations = reservations.length;

// 2. Chiffre d'affaires cumulé (on exclut les réservations annulées 'cancelled')
const chiffreAffaires = reservations
  .filter(r => r.status !== 'cancelled')
  .reduce((sum, r) => sum + (r.total || 0), 0);

// 3. Réservations confirmées
const nbConfirmees = reservations.filter(r => r.status === 'confirmed').length;

// 4. Réservations en attente de validation
const nbEnAttente = reservations.filter(r => r.status === 'pending').length;

// 5. Ventilation par type (Vols vs Séjours)
const nbVols = reservations.filter(r => !!r.vol).length;
const nbSejours = reservations.filter(r => !!r.sejour).length;

// Tableau des KPIs prêt pour le rendu en grille (.map)
const kpis = [
  {
    title: "Total Réservations",
    value: totalReservations.toLocaleString(),
    desc: `${nbVols} Vol${nbVols > 1 ? 's' : ''} • ${nbSejours} Séjour${nbSejours > 1 ? 's' : ''}`,
    icon: <ClipboardList className="w-5 h-5 text-indigo-600" />,
    iconBg: "bg-indigo-50"
  },
  {
    title: "Revenus Générés",
    value: `${chiffreAffaires.toLocaleString()} €`,
    desc: "Exclut les annulations",
    icon: <Euro className="w-5 h-5 text-emerald-600" />,
    iconBg: "bg-emerald-50"
  },
  {
    title: "Réservations Confirmées",
    value: nbConfirmees.toLocaleString(),
    desc: totalReservations > 0 ? `${Math.round((nbConfirmees / totalReservations) * 100)}% du total` : "0%",
    icon: <CheckCircle2 className="w-5 h-5 text-teal-600" />,
    iconBg: "bg-teal-50"
  },
  {
    title: "En Attente",
    value: nbEnAttente.toLocaleString(),
    desc: "Nécessite une action admin",
    icon: <Clock className="w-5 h-5 text-amber-600" />,
    iconBg: "bg-amber-50"
  }
];

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans">

      {/* EN-TÊTE DE PAGE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Réservations</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1">Suivez, filtrez et gérez l'ensemble des dossiers clients en temps réel.</p>
        </div>
        <button className="self-start sm:self-auto bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl inline-flex items-center gap-2 shadow-2xs transition-all cursor-pointer">
          <Download className="w-4 h-4 text-slate-500" />
          Exporter
        </button>
      </div>

      {/* 1. BLOC DE CARTES KPI (GRILLE) */}
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
  {kpis.map((kpi, index) => (
    <div key={index} className="bg-white border border-slate-100 rounded-2xl p-5 shadow-xs flex items-center justify-between">
      <div>
        <span className="text-[11px] font-bold tracking-wider text-slate-400 uppercase">{kpi.title}</span>
        <h3 className="text-xl font-black text-slate-900 mt-1">{kpi.value}</h3>
        <p className="text-[10px] font-semibold text-slate-400 mt-0.5">{kpi.desc}</p>
      </div>
      <div className={`w-11 h-11 ${kpi.iconBg} rounded-xl flex items-center justify-center shadow-3xs`}>
        {kpi.icon}
      </div>
    </div>
  ))}
</div>

      {/* 2. FILTRES ET ACTIONS BARRE */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-6 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Filtres de Catégories / Statuts */}
        <div className="flex flex-wrap items-center gap-2">
          <button className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer">
            <Filter className="w-3.5 h-3.5 text-slate-400" />
            Filtres :
          </button>
          <button className="bg-indigo-50 border border-indigo-200/60 text-indigo-600 text-xs font-black py-2 px-3.5 rounded-lg cursor-pointer">Tous</button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3.5 rounded-lg cursor-pointer">Confirmés</button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3.5 rounded-lg cursor-pointer">En attente</button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3.5 rounded-lg cursor-pointer">Annulés</button>

          <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block"></div>

          {/* Boutons de type sans émojis */}
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3 rounded-lg inline-flex items-center gap-1.5 cursor-pointer">
            <Plane className="w-3.5 h-3.5 text-indigo-500" /> Vols
          </button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3 rounded-lg inline-flex items-center gap-1.5 cursor-pointer">
            <Hotel className="w-3.5 h-3.5 text-emerald-500" /> Hôtels
          </button>
        </div>

        {/* Tri de la table */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <span className="text-xs font-bold text-slate-400">Trier par:</span>
          <select className="bg-slate-50 border border-slate-200 text-slate-800 text-xs font-extrabold py-2 px-3 rounded-lg outline-none cursor-pointer focus:border-indigo-500">
            <option>Date récente</option>
            <option>Montant élevé</option>
            <option>Statut urgent</option>
          </select>
        </div>
      </div>

      {/* 3. TABLEAU PRINCIPAL DES RÉSERVATIONS */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-100 text-[11px] font-black text-slate-400 uppercase tracking-wider">
                <th className="py-4 px-6 text-center w-24">ID Dossier</th>
                <th className="py-4 px-6">Client</th>
                <th className="py-4 px-6 text-center w-20">Type</th>
                <th className="py-4 px-6">Destination / Établissement</th>
                <th className="py-4 px-6 w-32">Date</th>
                <th className="py-4 px-6 w-28 text-center">Statut</th>
                <th className="py-4 px-6 w-40 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs font-bold text-slate-700">
              {reservations.map((item, index) => (
                <tr key={item._id || index} className="hover:bg-slate-50/40 transition-colors">
                  
                  {/* ID */}
                  <td className="py-4 px-6 text-center font-extrabold text-indigo-600 whitespace-nowrap">
                    #{String(item._id || '').slice(-6).toUpperCase()}
                  </td>

                  {/* Client */}
                  <td className="py-4 px-6 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-[10px] font-black flex items-center justify-center shadow-2xs uppercase">
                        {(item.user?.nom || 'U').slice(0, 1)}{(item.user?.prenom || 'N').slice(0, 1)}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-extrabold text-slate-900">{item.user?.nom} {item.user?.prenom}</span>
                        <span className="text-[10px] text-slate-400">{item.user?.email}</span>
                      </div>
                    </div>
                  </td>

                  {/* Type Icon (Remplacement Émojis) */}
                  <td className="py-4 px-6 text-center">
                    <div className="flex items-center justify-center">
                      {item.type === 'vol' ? (
                        <Plane className="w-4 h-4 text-indigo-500" />
                      ) : (
                        <Hotel className="w-4 h-4 text-emerald-500" />
                      )}
                    </div>
                  </td>

                  {/* Destination */}
                  <td className="py-4 px-6 text-slate-800 font-semibold whitespace-nowrap">
                    {item.type === 'vol'
                      ? `${item.volId?.origin || '??'} - ${item.volId?.destination || '??'}`
                      : (item.sejourId?.title || 'Séjour')}
                  </td>

                  {/* Date */}
                  <td className="py-4 px-6 text-slate-500 font-bold whitespace-nowrap">
                    {new Date(item.createdAt).toLocaleDateString('fr-FR')}
                  </td>

                  {/* Statut Badge */}
                  <td className="py-4 px-6 text-center whitespace-nowrap">
                    <select
                      value={item.status}
                      onChange={(e) => updateStatus(item._id, e.target.value)}
                      className={`px-3 py-1 rounded-full text-[10px] font-black appearance-none text-center cursor-pointer focus:outline-none transition-colors ${
                        item.status === 'Confirme' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                        item.status === 'Annule' ? 'bg-rose-50 text-rose-500 border border-rose-100' :
                        'bg-indigo-50 text-indigo-500 border border-indigo-100'
                      }`}
                    >
                      <option value="En attente">En attente</option>
                      <option value="Confirme">Confirmé</option>
                      <option value="Annule">Annulé</option>
                    </select>
                  </td>

                  {/* Actions Buttons */}
                  <td className="py-4 px-6 text-center whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <button className="border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-[11px] py-1.5 px-3 rounded-lg inline-flex items-center gap-1 transition-all shadow-3xs cursor-pointer">
                        <Eye className="w-3.5 h-3.5 text-slate-500" /> Voir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PIED DE TABLE : PAGINATION */}
        <div className="bg-white border-t border-slate-100 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <span className="text-[11px] font-bold text-slate-400">Affichage 1-5 sur 1,284 résultats</span>

          <div className="flex items-center justify-end gap-1">
            <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-3xs">1</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center justify-center cursor-pointer">2</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center justify-center cursor-pointer">3</button>
            <span className="text-slate-300 px-1 text-xs">...</span>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center justify-center cursor-pointer">124</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}