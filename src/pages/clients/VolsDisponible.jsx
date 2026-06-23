import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { useNavigate } from 'react-router-dom';

export default function VolsDisponibles() {
  const [vols, setVols] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  /**
   * Chargement des vols
   */
  useEffect(() => {
    let mounted = true;
    api.get('/vols')
      .then(data => {
        if (!mounted) return;
        setVols(data);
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

  /**
   * Redirection vers le tunnel de réservation
   */
  const handleBooking = (vol) => {
    navigate(`/client/reservation?vol=${vol._id}`);
  };

  if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Recherche des meilleurs vols...</div>;
  if (error) return <div className="p-8 text-rose-500 font-bold font-sans">{error}</div>;

  return (
    <div className="p-6 bg-slate-50/50 min-h-screen font-sans animate-fade-in">

      {/* 1. BARRE DE RÉCAPITULATIF DE RECHERCHE */}
      <div className="max-w-6xl mx-auto bg-white border border-slate-200/80 rounded-2xl p-4 shadow-2xs mb-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center">
        {/* Départ */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center gap-3">
          <span className="text-slate-400 text-xs">🛫</span>
          <div>
            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Départ</span>
            <span className="text-xs font-extrabold text-slate-800">Paris (CDG)</span>
          </div>
        </div>

        {/* Destination */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center gap-3">
          <span className="text-slate-400 text-xs">🛬</span>
          <div>
            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Destination</span>
            <span className="text-xs font-extrabold text-slate-800">Tokyo (HND)</span>
          </div>
        </div>

        {/* Date */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center gap-3">
          <span className="text-slate-400 text-xs">📅</span>
          <div>
            <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Date</span>
            <span className="text-xs font-extrabold text-slate-800">12 Oct. 2024</span>
          </div>
        </div>

        {/* Passagers & Bouton Modifier */}
        <div className="bg-slate-50 border border-slate-200/60 p-2.5 rounded-xl flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="text-slate-400 text-xs">👤</span>
            <div>
              <span className="block text-[9px] font-black text-slate-400 uppercase tracking-wide">Passagers</span>
              <span className="text-xs font-extrabold text-slate-800">1 Adulte</span>
            </div>
          </div>
          <button className="text-indigo-600 hover:text-indigo-700 font-black text-xs px-3 py-1 bg-indigo-50 rounded-lg cursor-pointer transition-colors">
            Modifier
          </button>
        </div>
      </div>

      {/* 2. CONTENU PRINCIPAL : FILTRES GAUCHE & RÉSULTATS DROITE */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">

        {/* COLONNE GAUCHE : FILTRES */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 shadow-2xs space-y-6">
          <h2 className="text-sm font-black text-slate-800 tracking-tight">Filtres</h2>

          {/* Filtre : Budget */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-bold">
              <span className="text-slate-700">Budget Max:</span>
              <span className="text-slate-900 font-extrabold">1200€</span>
            </div>
            {/* Ligne de simulation de slider */}
            <div className="h-1.5 bg-slate-100 rounded-full relative mt-1">
              <div className="absolute left-0 right-1/2 h-full bg-indigo-600 rounded-full"></div>
              <div className="absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-indigo-600 border-2 border-white rounded-full shadow-xs cursor-pointer"></div>
            </div>
            <div className="flex justify-between text-[10px] font-bold text-slate-400 pt-1">
              <span>300€</span>
              <span>2500€</span>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Filtre : Escales */}
          <div className="space-y-2.5">
            <span className="block text-xs font-black text-slate-700">Escales</span>
            <div className="space-y-2 text-xs font-bold text-slate-600">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Direct</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>1 escale</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>2+ escales</span>
              </label>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Filtre : Heures de départ */}
          <div className="space-y-2.5">
            <span className="block text-xs font-black text-slate-700">Heures de départ</span>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-bold text-slate-600">
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Matin</button>
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Après-midi</button>
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Soir</button>
              <button className="border border-slate-200 py-2 rounded-xl bg-white hover:bg-slate-50 cursor-pointer">Nuit</button>
            </div>
          </div>

          <hr className="border-slate-100" />

          {/* Filtre : Compagnies */}
          <div className="space-y-2.5">
            <span className="block text-xs font-black text-slate-700">Compagnies</span>
            <div className="space-y-2 text-xs font-bold text-slate-600">
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Air France</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Emirates</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded-sm border-slate-300 focus:ring-indigo-500" />
                <span>Japan Airlines</span>
              </label>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : LISTE DES VOLS */}
        <div className="lg:col-span-3 space-y-4">

          {/* Compteur et Tri */}
          <div className="flex justify-between items-center px-1">
            <p className="text-sm font-bold text-slate-500">
              <span className="text-indigo-600 font-black">12 vols</span> trouvés pour Paris vers Tokyo
            </p>
            <div className="flex items-center gap-2 text-xs font-bold">
              <span className="text-slate-400">Trier par :</span>
              <select className="text-indigo-600 font-black bg-transparent outline-none cursor-pointer">
                <option>Le moins cher</option>
                <option>Le plus rapide</option>
              </select>
            </div>
          </div>

          {/* Boucle d'affichage des cartes de vols (Réelles) */}
          {vols.map((vol) => (
            <div
              key={vol._id}
              className="bg-white border border-slate-200/80 rounded-2xl shadow-2xs p-5 relative overflow-hidden flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 hover:border-slate-300 transition-all font-sans"
            >
              {/* Badge Promo ou autre (statique pour l'instant) */}
              {vol.price < 500 && (
                <span className="absolute top-0 right-0 bg-emerald-400 text-slate-950 text-[9px] font-black px-3 py-1 rounded-bl-xl tracking-wide uppercase">
                  PRIX CANON
                </span>
              )}

              {/* Bloc Gauche : Compagnie */}
              <div className="flex items-center gap-4 min-w-[140px]">
                <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-xl shadow-inner">
                  ✈️
                </div>
                <div>
                  <span className="text-[10px] font-black text-slate-400 tracking-wider uppercase block">
                    {vol.flightNumber}
                  </span>
                  <span className="text-xs font-black text-slate-800 uppercase">
                    Air SmartFly
                  </span>
                </div>
              </div>

              {/* Bloc Central : Horaires & Trajet */}
              <div className="flex-1 flex items-center justify-between max-w-md mx-auto w-full">
                <div className="text-center sm:text-left">
                  <span className="block text-xl font-black text-slate-900 tracking-tight">
                    {new Date(vol.departureAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="block text-[10px] font-bold text-slate-400 mt-0.5 uppercase">{vol.departureCity}</span>
                </div>

                <div className="flex-1 flex flex-col items-center mx-6 relative">
                  <span className="text-[10px] font-bold text-slate-400 mb-1">Direct</span>
                  <div className="w-full h-0.5 bg-slate-200 relative flex items-center justify-center">
                    <div className="bg-indigo-600 p-0.5 rounded-full text-white transform rotate-90 text-[10px] absolute z-10 transition-transform hover:scale-125">
                      🛫
                    </div>
                  </div>
                  <span className="text-[9px] font-black mt-1 uppercase text-emerald-600 tracking-tighter">
                    Sans escale
                  </span>
                </div>

                <div className="text-center sm:text-right">
                  <span className="block text-xl font-black text-slate-900 tracking-tight">
                    {new Date(vol.arrivalAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="block text-[10px] font-bold text-slate-400 mt-0.5 uppercase">{vol.destination}</span>
                </div>
              </div>

              {/* Séparateur vertical */}
              <div className="hidden sm:block h-12 w-px bg-slate-100 mx-2"></div>

              {/* Bloc Droit : Tarif & Bouton */}
              <div className="text-center sm:text-right space-y-1.5 min-w-[120px]">
                <span className="block text-2xl font-black text-indigo-600 tracking-tight">{(vol.price || 0).toLocaleString()}€</span>
                <button
                  onClick={() => handleBooking(vol)}
                  className="w-full bg-slate-900 hover:bg-black text-white font-black text-[10px] py-2.5 px-4 rounded-xl shadow-lg shadow-slate-200 cursor-pointer transition-all tracking-widest uppercase"
                >
                  RÉSERVER
                </button>
                <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                  Bagage inclus
                </span>
              </div>
            </div>
          ))}

          {/* Action : Voir plus de vols */}
          <div className="pt-2 text-center">
            <button className="inline-flex items-center gap-1.5 text-indigo-600 hover:text-indigo-700 text-xs font-black cursor-pointer transition-colors">
              Voir plus de vols
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}