import { useState } from 'react';
import Table from '../../components/shared/Table';
import { Search, Users } from 'lucide-react';

export default function Clients() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('Tous');


  const clientsData = [
    { name: 'Sophie Marchand', email: 'sophie.m@gmail.com', totalTrips: 14, spent: '12 450 €', status: 'VIP', avatar: 'SM', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { name: 'Thomas Dubois', email: 'thomas.dubois@outlook.com', totalTrips: 8, spent: '6 120 €', status: 'Régulier', color: 'bg-indigo-50 text-indigo-600 border-indigo-200' },
    { name: 'Marie Courtois', email: 'm.courtois@corporate.fr', totalTrips: 22, spent: '24 800 €', status: 'VIP', avatar: 'MC', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { name: 'Lucas Rossi', email: 'lucas.rossi@yahoo.it', totalTrips: 2, spent: '1 450 €', status: 'Nouveau', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { name: 'Emma Watson', email: 'emma.w@icloud.com', totalTrips: 0, spent: '0 €', status: 'Inactif', color: 'bg-slate-100 text-slate-500 border-slate-200' }
  ];

  // Logique de filtrage dynamique
  const filteredClients = clientsData.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) || client.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'Tous' || client.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Fiches Clients</h1>
        <p className="text-slate-400 text-xs font-semibold">Analysez le comportement d'achat et fidélisez vos voyageurs réguliers.</p>
      </div>

      {/* MINI STATS CARDS (Bento Grid) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 rounded-xl"><Users /></div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Clients</p>
            <p className="text-2xl font-black text-slate-900">1 248</p>
          </div>
        </div>
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 rounded-xl">👑</div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Membres VIP</p>
            <p className="text-2xl font-black text-slate-900">84</p>
          </div>
        </div>
        <div className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 rounded-xl">📈</div>
          <div>
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Taux de Rétention</p>
            <p className="text-2xl font-black text-slate-900">68.4%</p>
          </div>
        </div>
      </div>

      {/* CONTROLS FILTERS BAR */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Barre de recherche */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search />
          </span>
          <input 
            type="text" 
            placeholder="Rechercher un voyageur (Nom, email)..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-brand transition-colors font-medium"
          />
        </div>

        {/* Filtrage par catégorie / Segment */}
        <div className="flex bg-slate-50 p-1 rounded-xl w-full md:w-auto overflow-x-auto">
          {['Tous', 'VIP', 'Régulier', 'Nouveau', 'Inactif'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer
                ${filterStatus === status 
                  ? 'bg-white text-brand shadow-sm' 
                  : 'text-slate-400 hover:text-slate-700'
                }
              `}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* TABLEAU DES CLIENTS */}
      <Table headers={['Client', 'Nombre de Voyages', 'Volume d\'achat', 'Segment', 'Actions']}>
        {filteredClients.length > 0 ? (
          filteredClients.map((client, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
              {/* Profil & Avatar */}
              <td className="px-6 py-4 flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 font-bold text-slate-700 text-xs flex items-center justify-center uppercase">
                  {client.avatar || client.name.substring(0,2)}
                </div>
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">{client.name}</span>
                  <span className="text-[11px] text-slate-400 font-medium">{client.email}</span>
                </div>
              </td>

              {/* Volume de Voyages */}
              <td className="px-6 py-4">
                <span className="text-xs font-bold text-slate-700 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100">
                  {client.totalTrips} vols / séjours
                </span>
              </td>

              {/* Total Dépensé */}
              <td className="px-6 py-4">
                <span className="text-sm font-black text-slate-900">{client.spent}</span>
              </td>

              {/* Segment de fidélité */}
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${client.color}`}>
                  {client.status}
                </span>
              </td>

              {/* Actions de consultation */}
              <td className="px-6 py-4">
                <button className="text-xs font-bold text-brand hover:text-brand-hover transition-colors">
                  Voir la fiche &rarr;
                </button>
              </td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="5" className="text-center py-12 text-sm font-semibold text-slate-400 bg-white">
              Aucun client trouvé dans ce segment.
            </td>
          </tr>
        )}
      </Table>

    </div>
  );
}