import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';

export default function MesSejours() {
  const [sejours, setSejours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    api
      .get('/sejours')
      .then((data) => {
        if (!mounted) return;
        setSejours(Array.isArray(data) ? data : []);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err?.message || 'Erreur lors du chargement des séjours');
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans animate-fade-in">
      {loading && <div className="text-sm font-bold text-slate-500">Chargement…</div>}
      {error && <div className="text-sm font-bold text-rose-600 mb-4">{error}</div>}

      {/* 1. EN-TÊTE ET FILTRES RAPIDES */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Mes Séjours</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1">Gérez vos hébergements et réservations d'hôtel.</p>
        </div>

        {/* Sélecteurs d'années et types (UI uniquement) */}
        <div className="flex items-center gap-3 self-start sm:self-auto">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200/40">
            <button className="bg-white text-indigo-600 text-xs font-black px-3 py-1.5 rounded-lg shadow-3xs cursor-pointer">2024</button>
            <button className="text-slate-500 text-xs font-bold px-3 py-1.5 rounded-lg cursor-pointer hover:text-slate-800">2023</button>
          </div>
          <select className="bg-white border border-slate-200 text-slate-700 text-xs font-bold py-2 px-3 rounded-xl outline-none cursor-pointer focus:border-indigo-500 shadow-3xs">
            <option>Tous les types</option>
            <option>Loisirs</option>
            <option>Affaires</option>
          </select>
        </div>
      </div>

      {/* 3. LES PROJETS DE SÉJOURS ACTUELS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {sejours.map((s) => (
          <div key={s._id} className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-2xs flex flex-col justify-between">
            <div className="h-40 relative bg-slate-100">
              {/* pas d’image côté backend (maquette -> placeholder) */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-200/60 to-violet-200/40" />
              <span className="absolute top-3 right-4 bg-amber-400 text-slate-950 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md shadow-2xs">
                {s.available ? 'DISPONIBLE' : 'INDISPONIBLE'}
              </span>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="text-sm font-black text-slate-900 tracking-tight">{s.title}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-0.5">{s.location || '—'}</p>
                </div>
                <button className="text-slate-400 hover:text-slate-700 font-bold text-sm">⋮</button>
              </div>

              <div className="grid grid-cols-2 gap-2 my-4 pt-3 border-t border-slate-50 text-[11px] font-bold text-slate-400">
                <div>
                  <span className="block text-[10px] text-indigo-500 font-black tracking-wide">🏨 SÉJOUR</span>
                  <span className="text-slate-800 font-extrabold block mt-0.5 truncate">{s.description ? 'Détail inclus' : '—'}</span>
                </div>
                <div>
                  <span className="block text-[10px] text-emerald-500 font-black tracking-wide">💶 PRIX</span>
                  <span className="text-slate-800 font-extrabold block mt-0.5 truncate">{typeof s.price === 'number' ? `${s.price}€` : '—'}</span>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs py-2.5 rounded-xl transition-all cursor-pointer shadow-3xs">
                  Réserver
                </button>
                <button className="border border-slate-200 hover:bg-slate-50 text-slate-600 p-2 rounded-xl transition-all cursor-pointer">🗺️</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 4. TABLEAU : Historique (UI pour l’instant) */}
      <div className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-xs font-black text-slate-800 uppercase tracking-wider">Historique des séjours</h3>
          <button className="text-indigo-600 text-xs font-black hover:underline flex items-center gap-1 cursor-pointer">
            Voir tout l'historique <span>›</span>
          </button>
        </div>

        <div className="p-6 text-sm font-bold text-slate-500">
          Les réservations seront branchées via `/api/reservations/me` (à faire ensuite).
        </div>
      </div>
    </div>
  );
}

