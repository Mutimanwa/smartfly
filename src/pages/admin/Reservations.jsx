import { useEffect, useState } from 'react';
import { api } from '../../services/api';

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
      // Mise à jour locale de l'état
      setReservations(prev => prev.map(res =>
        res._id === id ? { ...res, status: newStatus } : res
      ));
    } catch (err) {
      alert("Erreur lors de la mise à jour du statut : " + err.message);
    }
  };

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Chargement des dossiers...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans">

      {/* EN-TÊTE DE PAGE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Gestion des Réservations</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1">Suivez, filtrez et gérez l'ensemble des dossiers clients en temps réel.</p>
        </div>
        <button className="self-start sm:self-auto bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs py-2.5 px-4 rounded-xl inline-flex items-center gap-2 shadow-2xs transition-all cursor-pointer">
          <svg className="w-4 h-4 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Exporter
        </button>
      </div>

      {/* 1. BLOC DE CARTES KPI (GRILLE) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">

        {/* KPI : Total Réservations */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
            </div>
            <span className="text-[11px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">+12.5%</span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-4">Total Réservations</p>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">1,284</h3>
          <div className="w-full h-1 bg-slate-100 rounded-full mt-4 overflow-hidden">
            <div className="bg-indigo-600 h-full w-2/3 rounded-full"></div>
          </div>
        </div>

        {/* KPI : Vols en Attente */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-rose-50 flex items-center justify-center text-rose-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <span className="text-[9px] font-black text-rose-600 bg-rose-50 px-2 py-0.5 rounded-md uppercase tracking-wide">8 dossiers urgents</span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-4">Vols en attente</p>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">42</h3>
          <div className="w-full h-1 bg-slate-100 rounded-full mt-4 overflow-hidden">
            <div className="bg-rose-500 h-full w-1/4 rounded-full"></div>
          </div>
        </div>

        {/* KPI : Hôtels Confirmés */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-500">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" /></svg>
            </div>
            <span className="text-[10px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">98% Taux de succès</span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-4">Hôtels Confirmés</p>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">856</h3>
          <div className="w-full h-1 bg-slate-100 rounded-full mt-4 overflow-hidden">
            <div className="bg-emerald-500 h-full w-5/6 rounded-full"></div>
          </div>
        </div>

        {/* KPI : Chiffre d'affaires */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs">
          <div className="flex items-center justify-between">
            <div className="w-9 h-9 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <span className="text-[10px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">Ce mois-ci</span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-4">Chiffre d'affaires</p>
          <h3 className="text-2xl font-black text-slate-900 tracking-tight mt-1">142,500€</h3>
          <p className="text-[10px] text-emerald-600 font-bold mt-2 flex items-center gap-1">
            <span>↑ +24k vs mois dernier</span>
          </p>
        </div>
      </div>

      {/* 2. FILTRES ET ACTIONS BARRE */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-4 mb-6 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">

        {/* Filtres de Catégories / Statuts */}
        <div className="flex flex-wrap items-center gap-2">
          <button className="bg-slate-50 border border-slate-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1.5 cursor-pointer">
            <svg className="w-3.5 h-3.5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
            Filtres :
          </button>
          <button className="bg-indigo-50 border border-indigo-200/60 text-indigo-600 text-xs font-black py-2 px-3.5 rounded-lg cursor-pointer">Tous</button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3.5 rounded-lg cursor-pointer">Confirmés</button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3.5 rounded-lg cursor-pointer">En attente</button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3.5 rounded-lg cursor-pointer">Annulés</button>

          <div className="h-5 w-px bg-slate-200 mx-1 hidden sm:block"></div>

          {/* Segmenté Types (Vols / Hôtels) */}
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3 rounded-lg inline-flex items-center gap-1.5 cursor-pointer">
            ✈ Vols
          </button>
          <button className="bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-600 text-xs font-bold py-2 px-3 rounded-lg inline-flex items-center gap-1.5 cursor-pointer">
            🏨 Hôtels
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

                  {/* Type Icon */}
                  <td className="py-4 px-6 text-center text-base">
                    {item.type === 'vol' ? (
                      <span className="text-indigo-500" title="Vol">✈</span>
                    ) : (
                      <span className="text-emerald-500" title="Hôtel">🏨</span>
                    )}
                  </td>

                  {/* Destination */}
                  <td className="py-4 px-6 text-slate-800 font-semibold whitespace-nowrap">
                    {item.type === 'vol'
                      ? `${item.volId?.origin || '??'} → ${item.volId?.destination || '??'}`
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
                      className={`px-3 py-1 rounded-full text-[10px] font-black appearance-none text-center cursor-pointer focus:outline-none transition-colors ${item.status === 'Confirme' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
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
                        👁 Voir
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
          <span className="text-[11px] font-bold text-slate-400">Affichage 1–5 sur 1,284 résultats</span>

          <div className="flex items-center justify-end gap-1">
            <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer">‹</button>
            <button className="w-8 h-8 rounded-lg bg-indigo-600 text-white font-black text-xs flex items-center justify-center shadow-3xs">1</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center justify-center cursor-pointer">2</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center justify-center cursor-pointer">3</button>
            <span className="text-slate-300 px-1 text-xs">...</span>
            <button className="w-8 h-8 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 font-bold text-xs flex items-center justify-center cursor-pointer">124</button>
            <button className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-50 cursor-pointer">›</button>
          </div>
        </div>

      </div>

    </div>
  );
}