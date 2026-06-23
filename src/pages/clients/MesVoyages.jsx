import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function MesVoyages() {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Chargement de l'historique des voyages
   */
  useEffect(() => {
    let mounted = true;
    api.get('/reservations/me')
      .then(data => {
        if (!mounted) return;
        setReservations(data);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err?.message || "Erreur lors du chargement de vos voyages");
      })
      .finally(() => {
        if (!mounted) return;
        setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Récupération de vos souvenirs et départs...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  const totalSpent = reservations.reduce((sum, r) => sum + (r.total || 0), 0);

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      {/* En-tête */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Mes Voyages</h1>
          <p className="text-slate-500 text-sm">Gérez vos réservations en cours et vos souvenirs de voyage.</p>
        </div>
        <div className="bg-white p-1 rounded-lg border flex gap-1">
          {['Tous', 'À venir', 'Passés'].map((tab, i) => (
            <button key={tab} className={`px-4 py-1.5 text-sm font-bold rounded-md ${i === 0 ? 'bg-slate-900 text-white' : 'text-slate-600'}`}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Cartes de Voyages (Données réelles) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {reservations.map((res) => (
          <div key={res._id} className="bg-white rounded-[32px] overflow-hidden border border-slate-200 shadow-sm transition-all hover:shadow-xl hover:shadow-indigo-500/5 group">
            <div className="h-52 relative overflow-hidden">
              <img
                src={res.sejour?.image || 'https://images.unsplash.com/photo-1436491865332-7a61a109c05e?auto=format&fit=crop&w=800&q=80'}
                alt={res.sejour?.title || res.vol?.destination}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className={`absolute top-4 right-4 text-white text-[9px] font-black px-3 py-1.5 rounded-full flex items-center gap-2 uppercase tracking-widest shadow-lg ${res.status === 'confirmed' ? 'bg-emerald-500' : res.status === 'pending' ? 'bg-amber-500' : 'bg-rose-500'
                }`}>
                <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span> {res.status}
              </span>
            </div>
            <div className="p-6">
              <h2 className="text-xl font-black text-slate-900 tracking-tight leading-tight">
                {res.sejour?.title || res.vol?.destination}
              </h2>
              <p className="text-slate-400 text-[10px] font-black uppercase tracking-widest mt-1">
                {new Date(res.createdAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>

              <div className="my-6 space-y-4 pt-5 border-t border-slate-50">
                {res.vol && (
                  <div className="flex items-center gap-3">
                    <span className="text-indigo-500">✈️</span>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">VOL {res.vol.flightNumber}</p>
                      <p className="text-xs font-bold text-slate-700">{res.vol.departureCity} ➞ {res.vol.destination}</p>
                    </div>
                  </div>
                )}
                {res.sejour && (
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-500">🏨</span>
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">HÉBERGEMENT</p>
                      <p className="text-xs font-bold text-slate-700">{res.sejour.location}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-5 border-t border-slate-50 mt-5">
                <span className="text-lg font-black text-slate-900">{(res.total || 0).toLocaleString()}€</span>
                <button
                  onClick={() => navigate(`/client/voyages/detail?id=${res._id}`)}
                  className="bg-slate-900 text-white font-black text-[9px] tracking-widest px-6 py-3 rounded-2xl hover:bg-black transition-all cursor-pointer"
                >
                  DÉTAILS
                </button>
              </div>
            </div>
          </div>
        ))}
        {reservations.length === 0 && (
          <div className="col-span-full bg-white border-2 border-dashed border-slate-100 rounded-[40px] p-20 text-center space-y-4">
            <div className="w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mx-auto text-indigo-600">🗺️</div>
            <h3 className="text-lg font-black text-slate-950">Pas encore de voyage ?</h3>
            <p className="text-sm font-semibold text-slate-400 max-w-xs mx-auto italic">Il est temps de commencer votre prochaine aventure avec SmartFly.</p>
          </div>
        )}
      </div>

      {/* Footer sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-indigo-600 rounded-2xl p-8 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-black mb-2">Statut du Voyage en Cours</h3>
            <p className="text-indigo-100 text-sm max-w-md mb-6">Votre prochain vol pour Tokyo (AF274) décolle dans 12 jours. Votre hôtel est confirmé et les transferts sont réservés.</p>
            <div className="flex gap-4">
              <div className="bg-white/20 px-6 py-3 rounded-xl font-bold">Check-in Ouvert</div>
              <div className="bg-white/20 px-6 py-3 rounded-xl font-bold">Bagages 2 x 23kg</div>
            </div>
          </div>
          <div className="text-8xl opacity-20">🚀</div>
        </div>

        <div className="bg-white rounded-2xl p-8 border border-slate-200">
          <p className="text-slate-400 text-sm font-bold uppercase mb-2">Budget Total 2024</p>
          <h2 className="text-4xl font-black text-slate-900 mb-2">12,450 €</h2>
          <p className="text-emerald-500 font-bold text-sm">↗ +4% vs. l'année dernière</p>
        </div>
      </div>
    </div>
  );
}