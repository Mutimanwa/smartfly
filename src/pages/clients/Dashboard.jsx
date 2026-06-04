import { Hotel, Plane } from 'lucide-react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
// import Card from '../../components/ui/Card';

export default function Dashboard() {
  // Icônes SVG Inline pour éviter les dépendances lourdes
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
          <h1 className="text-2xl font-black text-slate-900">Bonjour, Julien !</h1>
          <p className="text-slate-400 text-xs font-semibold">Ravi de vous revoir sur SmartFly</p>
        </div>
        <div className="relative w-full md:w-72">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Icons.Search />
          </span>
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>
      </div>

      {/* 2. STATS GRID (Les 4 indicateurs du haut) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {/* Card Voyages Réservés (Bleu Plein) */}
        <div className="bg-indigo-600 text-white p-6 rounded-2xl relative overflow-hidden shadow-md shadow-indigo-600/10">
          <div className="flex justify-between items-start">
            <p className="text-xs font-bold tracking-wider opacity-80 uppercase">Voyages Réservés</p>
            <Icons.Plane />
          </div>
          <p className="text-4xl font-black mt-4">12</p>
          <p className="text-xs font-medium opacity-90 mt-1">+2 ce mois-ci</p>
        </div>

        {/* Card Prochains Vols */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start text-slate-400">
            <p className="text-xs font-bold tracking-wider uppercase">Prochains Vols</p>
            <div className="text-indigo-600"><Icons.Clock /></div>
          </div>
          <p className="text-4xl font-black text-slate-900 mt-4">03</p>
          <p className="text-xs font-bold text-emerald-600 mt-1">Prochain dans 4j</p>
        </div>

        {/* Card Dépenses Totales */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start text-slate-400">
            <p className="text-xs font-bold tracking-wider uppercase">Dépenses Totales</p>
            <div className="text-rose-500"><Icons.Wallet /></div>
          </div>
          <p className="text-4xl font-black text-slate-900 mt-4">3 450€</p>
          <p className="text-xs font-medium text-slate-400 mt-1">Moy. 862€ / voyage</p>
        </div>

        {/* Card Messages */}
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start text-slate-400">
            <p className="text-xs font-bold tracking-wider uppercase">Messages</p>
            <div className="text-teal-500"><Icons.Mail /></div>
          </div>
          <p className="text-4xl font-black text-slate-900 mt-4">08</p>
          <p className="text-xs font-bold text-teal-600 mt-1">3 non lus</p>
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
              <h2 className="font-bold text-slate-800">Historique des réservations</h2>
              <button className="text-xs font-bold text-indigo-600 hover:underline">Voir tout</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-6">Voyageur</th>
                    <th className="py-3 px-6">Itinéraire</th>
                    <th className="py-3 px-6">Date</th>
                    <th className="py-3 px-6">Statut</th>
                    <th className="py-3 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-semibold text-slate-700 divide-y divide-slate-50">
                  {[
                    { name: 'Sophie M.', route: 'Paris ➔ Tokyo', date: '12 Oct 2023', status: 'CONFIRMÉ', variant: 'bg-emerald-50 text-emerald-600' },
                    { name: 'Thomas D.', route: 'Londres ➔ New York', date: '25 Nov 2023', status: 'EN ATTENTE', variant: 'bg-indigo-50 text-indigo-600' },
                    { name: 'Marie C.', route: 'Lyon ➔ Rome', date: '05 Déc 2023', status: 'CONFIRMÉ', variant: 'bg-emerald-50 text-emerald-600' }
                  ].map((row, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-6 flex items-center gap-3">
                        <div className="w-7 h-7 rounded-full bg-slate-200 font-bold flex items-center justify-center text-[10px] text-slate-600 uppercase">
                          {row.name.substring(0,2)}
                        </div>
                        <span className="text-slate-900 font-bold">{row.name}</span>
                      </td>
                      <td className="py-4 px-6 text-slate-500">{row.route}</td>
                      <td className="py-4 px-6 text-slate-500">{row.date}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${row.variant}`}>
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button className="p-1 hover:bg-slate-100 rounded-lg transition-colors inline-block">
                          <Icons.Dots />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* COLONNE DROITE (Prochain départ & Actions Rapides) */}
        <div className="space-y-6">
          
          {/* Carte Immersive Prochain Départ */}
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
            <div className="relative h-44 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=80')" }}>
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4">
                <span className="bg-indigo-600 text-white text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">Prochain départ</span>
                <h3 className="text-white font-black text-lg mt-1">Tokyo Haneda</h3>
              </div>
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-indigo-600"><Plane /></span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Vol AF272</h4>
                    <p className="text-[11px] text-slate-400 font-medium">Paris (CDG) ➔ Tokyo (HND)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 text-indigo-600"><Hotel /></span>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">Park Hyatt Tokyo</h4>
                    <p className="text-[11px] text-slate-400 font-medium">5 Nuits • Suite Junior</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-5 border-t border-slate-100 mt-5 flex justify-between items-center">
                <span className="text-[11px] font-bold text-slate-400">Départ dans 4 jours</span>
                <div className="flex -space-x-2">
                  <div className="w-6 h-6 rounded-full bg-indigo-200 border-2 border-white text-[8px] flex items-center justify-center font-bold">JL</div>
                  <div className="w-6 h-6 rounded-full bg-slate-300 border-2 border-white text-[8px] flex items-center justify-center font-bold">SM</div>
                </div>
              </div>

              <button className="w-full mt-4 text-center border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 py-2.5 rounded-xl text-xs font-bold transition-all">
                Gérer ma réservation
              </button>
            </div>
          </div>

          {/* Module Actions Rapides */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase mb-4">Actions Rapides</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-4 border border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-indigo-50/30 transition-all flex flex-col items-center justify-center text-center gap-2">
                <Icons.Visa />
                <span className="text-xs font-bold text-slate-700">Carte Visa</span>
              </button>
              <button className="p-4 border border-slate-100 rounded-xl hover:border-indigo-100 hover:bg-indigo-50/30 transition-all flex flex-col items-center justify-center text-center gap-2">
                <Icons.Support />
                <span className="text-xs font-bold text-slate-700">Support</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}