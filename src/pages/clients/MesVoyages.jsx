import React from 'react';

export default function MesVoyages() {
  const voyages = [
    {
      destination: 'Tokyo, Japon',
      dates: '15 Oct - 25 Oct 2024',
      status: 'Confirmé',
      statusColor: 'bg-emerald-500',
      vol: 'Vol AF274 | Air France • Premium Eco',
      hotel: 'Park Hyatt Tokyo',
      img: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80'
    },
    {
      destination: 'Santorin, Grèce',
      dates: '04 Juil - 11 Juil 2024',
      status: 'En attente',
      statusColor: 'bg-rose-500',
      vol: 'Vol AE412 | Aegean Airlines • Business',
      hotel: 'Canaves Oia Luxury Suites',
      img: 'https://images.unsplash.com/photo-1613395877344-13d4a8e8d4a3?auto=format&fit=crop&w=400&q=80'
    },
    {
      destination: 'New York, USA',
      dates: '12 Mai - 19 Mai 2024',
      status: 'Terminé',
      statusColor: 'bg-slate-400',
      vol: 'Vol DL012 | Delta Airlines • Eco',
      hotel: 'The Standard, High Line',
      img: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=400&q=80'
    }
  ];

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

      {/* Cartes de Voyages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {voyages.map((v, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden border border-slate-200">
            <div className="h-48 relative">
              <img src={v.img} alt={v.destination} className="w-full h-full object-cover" />
              <span className={`absolute top-3 right-3 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1.5 ${v.statusColor}`}>
                <span className="w-2 h-2 bg-white rounded-full"></span> {v.status}
              </span>
            </div>
            <div className="p-5">
              <h2 className="text-xl font-black text-slate-900">{v.destination}</h2>
              <p className="text-slate-400 text-sm mb-4">{v.dates}</p>
              <div className="space-y-3 mb-6 text-sm">
                <p className="flex items-center gap-2 text-slate-700">✈️ {v.vol}</p>
                <p className="flex items-center gap-2 text-slate-700">🏨 {v.hotel}</p>
              </div>
              <button className="w-full py-2.5 border border-slate-200 rounded-xl font-bold text-sm hover:bg-slate-50">
                {i === 2 ? 'Revoir le voyage 🕒' : 'Voir détails →'}
              </button>
            </div>
          </div>
        ))}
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