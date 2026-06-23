import { useEffect, useState } from 'react';
import { api } from '../../services/api.js';
import { useNavigate } from 'react-router-dom';

export default function MesSejours() {
  const [sejours, setSejours] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /**
   * Chargement des séjours disponibles
   */
  useEffect(() => {
    let mounted = true;
    api.get('/sejours')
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
    return () => { mounted = false; };
  }, []);

  /**
   * Redirection vers le tunnel de réservation
   */
  const handleBooking = (sejour) => {
    navigate(`/client/reservation?sejour=${sejour._id}`);
  };

  if (loading && sejours.length === 0) return <div className="p-8 text-slate-400 font-bold font-sans tracking-tight">Exploration des destinations de rêve...</div>;

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans animate-fade-in pb-24">
      {error && <div className="text-sm font-bold text-rose-600 mb-4 bg-rose-50 p-4 rounded-2xl border border-rose-100">{error}</div>}

      {/* 1. EN-TÊTE */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Découvrez nos Séjours</h1>
          <p className="text-xs font-semibold text-slate-400 mt-1 uppercase tracking-wider">Évadez-vous avec nos expériences sur mesure.</p>
        </div>
      </div>

      {/* 2. GRILLE DES SÉJOURS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {sejours.map((s) => (
          <div key={s._id} className="bg-white border border-slate-200/80 rounded-[32px] overflow-hidden shadow-2xs flex flex-col group hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-500">
            <div className="h-56 relative bg-slate-100 overflow-hidden">
              <img
                src={s.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'}
                alt={s.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <span className={`absolute top-4 right-4 text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg ${s.available ? 'bg-emerald-400 text-slate-950' : 'bg-rose-500 text-white'
                }`}>
                {s.available ? 'DISPONIBLE' : 'INDISPONIBLE'}
              </span>
            </div>

            <div className="p-6 flex-1 flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-lg font-black text-slate-900 tracking-tight leading-tight">{s.title}</h4>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 flex items-center gap-1 uppercase">
                    <svg className="w-3 h-3 text-indigo-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" /></svg>
                    {s.location || 'Monde'}
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500 font-medium line-clamp-2 leading-relaxed mb-6">
                {s.description || 'Profitez d\'un séjour inoubliable dans ce lieu d\'exception sélectionné par nos soins.'}
              </p>

              <div className="mt-auto pt-5 border-t border-slate-50 flex items-center justify-between gap-4">
                <div>
                  <span className="block text-[9px] text-indigo-500 font-black tracking-widest uppercase">PRIX PAR PERSONNE</span>
                  <span className="text-2xl font-black text-slate-900 tracking-tighter">
                    {typeof s.price === 'number' ? `${s.price.toLocaleString()}€` : 'Sur devis'}
                  </span>
                </div>

                <button
                  disabled={!s.available || loading}
                  className={`px-6 py-3 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all shadow-lg ${s.available
                    ? 'bg-slate-900 text-white hover:bg-black hover:scale-105 active:scale-95 shadow-slate-200'
                    : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  onClick={() => handleBooking(s)}
                >
                  {loading ? 'CHARGEMENT...' : 'RÉSERVER MAINTENANT'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {sejours.length === 0 && !loading && (
        <div className="bg-white border-2 border-dashed border-slate-100 rounded-[32px] p-20 text-center space-y-4">
          <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">🏝️</div>
          <h3 className="text-lg font-black text-slate-900">Aucun séjour disponible</h3>
          <p className="text-sm font-semibold text-slate-400 max-w-xs mx-auto">Revenez plus tard pour découvrir nos nouvelles offres exclusives.</p>
        </div>
      )}
    </div>
  );
}

