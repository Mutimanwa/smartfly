import { Hotel, Plane } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useEffect, useState } from 'react';
import { api } from '../../services/api';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  /**
   * Chargement des données du dashboard
   */
  useEffect(() => {
    let mounted = true;
    const fetchData = async () => {
      try {
        const [userData, resData] = await Promise.all([
          api.get('/auth/me'),
          api.get('/reservations/me')
        ]);
        if (!mounted) return;
        setUser(userData);
        setReservations(resData);
      } catch (err) {
        if (!mounted) return;
        setError(err?.message || "Erreur lors du chargement des données");
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };
    fetchData();
    return () => { mounted = false; };
  }, []);

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Chargement de votre espace...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  // Calculs dynamiques
  const totalTrips = reservations.length;
  const totalSpent = reservations.reduce((sum, r) => sum + (r.total || 0), 0);
  const confirmedTrips = reservations.filter(r => r.status === 'confirmed').length;
  const nextTrip = reservations.find(r => r.status === 'confirmed' || r.status === 'pending');

  // Icônes SVG Inline
  const Icons = {
    Plane: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>,
    Clock: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    Wallet: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
    Mail: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>,
    Search: () => <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>,
    Dots: () => <svg className="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>,
    Visa: () => <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>,
    Support: () => <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  };

  return (
    <div className="space-y-8 animate-fade-in">

      {/* 1. TOP BAR GREETING (S'intègre harmonieusement dans le Layout) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Bonjour, {user?.prenom || user?.nom || 'Voyageur'} !</h1>
          <p className="text-slate-400 text-xs font-semibold">Ravi de vous revoir sur SmartFly</p>
        </div>
        <div className="relative w-full md:w-72">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Icons.Search />
          </span>
          <input
            type="text"
            placeholder="Où voulez-vous aller ?"
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* 2. STATS GRID (Données réelles) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-indigo-600 text-white p-6 rounded-2xl relative overflow-hidden shadow-md shadow-indigo-600/10">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold tracking-wider opacity-80 uppercase">Voyages Réservés</p>
            <Icons.Plane />
          </div>
          <p className="text-4xl font-black mt-4">{totalTrips}</p>
          <p className="text-xs font-medium opacity-90 mt-1">{confirmedTrips} confirmés</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start text-slate-400">
            <p className="text-xs font-bold tracking-wider uppercase">Prochains Vols</p>
            <div className="text-indigo-600"><Icons.Clock /></div>
          </div>
          <p className="text-4xl font-black text-slate-900 mt-4">{confirmedTrips}</p>
          <p className="text-xs font-bold text-emerald-600 mt-1">{nextTrip ? 'Un voyage approche !' : 'Aucun vol prévu'}</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start text-slate-400">
            <p className="text-xs font-bold tracking-wider uppercase">Dépenses Totales</p>
            <div className="text-rose-500"><Icons.Wallet /></div>
          </div>
          <p className="text-4xl font-black text-slate-900 mt-4">{totalSpent.toLocaleString()}€</p>
          <p className="text-xs font-medium text-slate-400 mt-1">Investi dans vos voyages</p>
        </div>

        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start text-slate-400">
            <p className="text-xs font-bold tracking-wider uppercase">Support</p>
            <div className="text-teal-500"><Icons.Support /></div>
          </div>
          <p className="text-4xl font-black text-slate-900 mt-4">24/7</p>
          <p className="text-xs font-bold text-teal-600 mt-1">Assistance active</p>
        </div>
      </div>

      {/* 3. SECTION PRINCIPALE (Layout 2 colonnes asymétriques) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* COLONNE GAUCHE (Recherche rapide & Historique) */}
        <div className="lg:col-span-2 space-y-6">

          {/* Bloc Recherche Intégré */}
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><Icons.Search /></div>
              <h2 className="font-bold text-slate-800">Où allez-vous ?</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
              <Input label="DÉPART" id="dep" placeholder="Paris (CDG)" />
              <Input label="DESTINATION" id="dest" placeholder="Ville ou pays" />
              <Input label="DATE" id="date" type="date" />
            </div>
            <div className="mt-4 flex justify-end">
              <Button variant="brand" className="px-6 py-2.5 font-bold shadow-md shadow-indigo-600/10">Rechercher</Button>
            </div>
          </div>

          {/* Tableau d'historique des Réservations */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 flex justify-between items-center border-b border-slate-50">
              <h2 className="font-bold text-slate-800 tracking-tight">Historique des réservations</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-6">Service</th>
                    <th className="py-3 px-6">Itinéraire / Titre</th>
                    <th className="py-3 px-6">Date</th>
                    <th className="py-3 px-6 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-semibold text-slate-700 divide-y divide-slate-50">
                  {reservations.slice(0, 5).map((row) => (
                    <tr key={row._id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 flex items-center gap-3 font-bold uppercase italic">
                        {row.sejour ? '🛏️ Séjour' : '✈️ Vol'}
                      </td>
                      <td className="py-4 px-6 text-slate-900 font-bold">
                        {row.sejour?.title || `${row.vol?.departureCity} ➔ ${row.vol?.destination}`}
                      </td>
                      <td className="py-4 px-6 text-slate-500">
                        {new Date(row.createdAt).toLocaleDateString('fr-FR')}
                      </td>
                      <td className="py-4 px-6 text-right">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-black tracking-widest ${row.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' :
                            row.status === 'pending' ? 'bg-indigo-50 text-indigo-600' :
                              'bg-rose-50 text-rose-600'
                          }`}>
                          {row.status.toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))}
                  {reservations.length === 0 && (
                    <tr>
                      <td colSpan="4" className="py-12 text-center text-slate-400 font-bold">Aucune réservation pour le moment.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE (Prochain départ & Actions Rapides) */}
        <div className="space-y-6">
          {/* Carte Immersive Prochain Départ */}
          {nextTrip ? (
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
              <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: `url(${nextTrip.sejour?.image || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=80'})` }}>
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <span className="bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
                    {nextTrip.status === 'confirmed' ? 'Départ confirmé' : 'En attente'}
                  </span>
                  <h3 className="text-white font-black text-lg mt-1">
                    {nextTrip.sejour?.title || nextTrip.vol?.destination}
                  </h3>
                </div>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {nextTrip.vol && (
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-indigo-600 font-bold"><Plane size={18} /></span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">Vol {nextTrip.vol.flightNumber}</h4>
                        <p className="text-[11px] text-slate-500 font-semibold">{nextTrip.vol.departureCity} ➔ {nextTrip.vol.destination}</p>
                      </div>
                    </div>
                  )}
                  {nextTrip.sejour && (
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 text-emerald-600 font-bold"><Hotel size={18} /></span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{nextTrip.sejour.title}</h4>
                        <p className="text-[11px] text-slate-500 font-semibold italic">{nextTrip.sejour.location}</p>
                      </div>
                    </div>
                  )}
                </div>
                <button className="w-full mt-6 text-center bg-slate-900 text-white py-3 rounded-xl text-xs font-black tracking-widest hover:bg-black transition-all">
                  VOIR LES DÉTAILS
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-indigo-50 border-2 border-dashed border-indigo-200 rounded-2xl p-8 text-center space-y-3">
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto text-indigo-600 shadow-sm">
                <Plane size={24} />
              </div>
              <h3 className="text-sm font-black text-indigo-950">Prêt pour l'aventure ?</h3>
              <p className="text-[11px] font-semibold text-indigo-600/70">Réservez votre prochain voyage et retrouvez-le ici.</p>
            </div>
          )}

          {/* Module Actions Rapides */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">Actions Rapides</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 border border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-indigo-50/30 transition-all flex flex-col items-center justify-center text-center gap-2">
                <Icons.Visa />
                <span className="text-[10px] font-black text-slate-700 tracking-tight">MOYENS DE PAIEMENT</span>
              </button>
              <button className="p-4 border border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-indigo-50/30 transition-all flex flex-col items-center justify-center text-center gap-2">
                <Icons.Support />
                <span className="text-[10px] font-black text-slate-700 tracking-tight">AIDE & SUPPORT</span>
              </button>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}