import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function VolsDisponibles() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('Moins cher');

  // Simulation des vols disponibles trouvés suite à la recherche
  const volsDispo = [
    { id: 'SF-102', company: 'Air France', logo: '🇫🇷', depTime: '06:20', arrTime: '16:15', from: 'CDG', to: 'HND', duration: '11h 55m', type: 'Direct', price: '850', seats: '4' },
    { id: 'SF-409', company: 'Qatar Airways', logo: '🇶🇦', depTime: '14:10', arrTime: '23:45', from: 'CDG', to: 'HND', duration: '14h 35m', type: '1 escale (Doha)', price: '720', seats: '9' },
    { id: 'SF-882', company: 'Emirates', logo: '🇦🇪', depTime: '21:45', arrTime: '09:20', from: 'CDG', to: 'HND', duration: '16h 35m', type: '1 escale (Dubai)', price: '790', seats: '2' }
  ];

  const handleSelectFlight = (flightId) => {
    // Redirection vers l'étape suivante : Le Paiement sécurisé
    navigate(`/client/paiement?flight=${flightId}`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Récapitulatif de la recherche */}
      <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Votre recherche</span>
          <h2 className="text-lg font-black text-slate-900 mt-0.5">Paris (CDG) ➔ Tokyo (HND)</h2>
          <p className="text-slate-400 text-xs font-semibold">Aller simple • 1 Passager • Classe Éco</p>
        </div>
        <button onClick={() => navigate('/client/dashboard')} className="text-xs font-bold text-brand hover:underline">
          Modifier la recherche
        </button>
      </div>

      {/* Barre de tri */}
      <div className="flex items-center justify-between bg-slate-100/60 p-1.5 rounded-xl max-w-md">
        {['Moins cher', 'Plus rapide', 'Recommandé'].map((tab) => (
          <button
            key={tab}
            onClick={() => setSelectedFilter(tab)}
            className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer
              ${selectedFilter === tab ? 'bg-white text-brand shadow-xs' : 'text-slate-400 hover:text-slate-600'}
            `}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Liste des billets / cartes de vol */}
      <div className="space-y-4">
        {volsDispo.map((vol) => (
          <div key={vol.id} className="bg-white border border-slate-100 hover:border-brand/30 rounded-2xl shadow-sm overflow-hidden p-6 transition-all group">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              
              {/* Infos Compagnie */}
              <div className="flex items-center gap-3.5 min-w-45">
                <div className="w-10 h-10 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-center text-xl shadow-xs">
                  {vol.logo}
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900">{vol.company}</h4>
                  <span className="text-[10px] text-slate-400 font-mono font-bold uppercase">{vol.id}</span>
                </div>
              </div>

              {/* Ligne temporelle / Itinéraire */}
              <div className="flex-1 w-full grid grid-cols-3 items-center text-center max-w-xl mx-auto">
                <div className="text-left">
                  <p className="text-lg font-black text-slate-900">{vol.depTime}</p>
                  <p className="text-[11px] font-bold text-slate-400 tracking-wide uppercase">{vol.from}</p>
                </div>

                <div className="relative flex flex-col items-center justify-center">
                  <span className="text-[10px] font-bold text-slate-400 mb-1">{vol.duration}</span>
                  {/* Ligne pointillée graphique */}
                  <div className="w-full flex items-center justify-center relative my-1">
                    <div className="w-full h-px bg-slate-200 border-dashed" />
                    <span className="absolute text-brand bg-white px-1">✈️</span>
                  </div>
                  <span className={`text-[10px] font-bold mt-1 ${vol.type === 'Direct' ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {vol.type}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-lg font-black text-slate-900">{vol.arrTime}</p>
                  <p className="text-[11px] font-bold text-slate-400 tracking-wide uppercase">{vol.to}</p>
                </div>
              </div>

              {/* Prix et CTA d'achat */}
              <div className="w-full lg:w-auto pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-50 flex lg:flex-col justify-between lg:justify-center items-center lg:items-end gap-3 lg:pl-6 lg:border-l lg:border-slate-100">
                <div className="text-left lg:text-right">
                  <p className="text-2xl font-black text-slate-900">{vol.price} €</p>
                  <p className="text-[10px] font-bold text-status-danger">Plus que {vol.seats} places !</p>
                </div>
                <Button 
                  variant="brand" 
                  onClick={() => handleSelectFlight(vol.id)}
                  className="text-xs font-bold px-5 py-2.5 shadow-md shadow-brand/5"
                >
                  Sélectionner
                </Button>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}