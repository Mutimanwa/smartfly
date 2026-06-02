export default function SejoursClient() {
  const mesOffres = [
    { name: 'Park Hyatt Tokyo', loc: 'Shinjuku, Tokyo', img: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=500&q=80', tag: 'Confirmé', tagColor: 'bg-emerald-50 text-emerald-600', desc: 'Suite Junior • Formule Petit-déjeuner inclus • Accès Spa & Premium Lounge' },
    { name: 'Stella Luxury Resort', loc: 'Atoll de Malé, Maldives', img: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=500&q=80', tag: 'Option en attente', tagColor: 'bg-amber-50 text-amber-600', desc: 'Overwater Villa • All Inclusive • Transfert hydravion inclus' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Mes Séjours & Hôtels</h1>
        <p className="text-slate-400 text-xs font-semibold">Retrouvez vos hébergements d'exception, vouchers et détails d'enregistrement.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mesOffres.map((off, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl shadow-sm overflow-hidden flex flex-col group hover:border-slate-200 transition-all">
            <div className="h-48 relative overflow-hidden bg-slate-100">
              <img src={off.img} alt={off.name} className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
              <span className={`absolute top-4 left-4 text-[10px] font-bold px-2.5 py-1 rounded-full ${off.tagColor} shadow-sm font-semibold`}>
                {off.tag.toUpperCase()}
              </span>
            </div>
            
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] font-bold text-brand uppercase tracking-wider">{off.loc}</span>
                <h3 className="text-base font-black text-slate-900 mt-0.5">{off.name}</h3>
                <p className="text-slate-500 text-xs mt-2 leading-relaxed font-medium">{off.desc}</p>
              </div>

              <div className="pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                <button className="font-bold text-brand hover:underline">Afficher le Voucher</button>
                <button className="font-bold text-slate-400 hover:text-slate-600">Contacter l'hôtel</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}