import  { useState } from 'react';
import Button from '../../components/ui/Button';
// import Input from '../../components/ui/Input';
import Table from '../../components/shared/Table';
import { Plus, Search } from 'lucide-react';

export default function Vols() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('Tous');

  // Données de simulation basées sur la structure de ta maquette agence
  const volsData = [
    { id: 'SF-2026-01', company: 'Air France', from: 'Paris (CDG)', to: 'Tokyo (HND)', date: '15 Juin 2026', time: '14:20', price: '850€', capacity: '82%', status: 'Planifié', color: 'bg-indigo-50 text-indigo-600' },
    { id: 'SF-2026-02', company: 'Emirates', from: 'Dubai (DXB)', to: 'Zanzibar (ZNZ)', date: '18 Juin 2026', time: '08:45', price: '620€', capacity: '95%', status: 'Complet', color: 'bg-rose-50 text-rose-600' },
    { id: 'SF-2026-03', company: 'Qatar Airways', from: 'Bruxelles (BRU)', to: 'Bujumbura (BJM)', date: '22 Juin 2026', time: '21:10', price: '1 100€', capacity: '45%', status: 'Planifié', color: 'bg-indigo-50 text-indigo-600' },
    { id: 'SF-2026-04', company: 'Kenya Airways', from: 'Nairobi (NBO)', to: 'Paris (CDG)', date: '02 Juil 2026', time: '11:30', price: '780€', capacity: '0%', status: 'Annulé', color: 'bg-slate-100 text-slate-500' }
  ];

  // Filtres logiques
  const filteredVols = volsData.filter(vol => {
    const matchesSearch = vol.to.toLowerCase().includes(searchTerm.toLowerCase()) || vol.id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'Tous' || vol.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* HEADER SECTION */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Gestion des Vols</h1>
          <p className="text-slate-400 text-xs font-semibold">Planifiez, modifiez et suivez la capacité des vols de l'agence.</p>
        </div>
        <Button variant="brand" className="flex items-center gap-2 text-xs font-bold shadow-md shadow-brand/10 px-5 py-3">
          <Plus /> Ajouter un vol
        </Button>
      </div>

      {/* CONTROLS & FILTERS BAR */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Barre de recherche locale */}
        <div className="relative w-full md:w-80">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search />
          </span>
          <input 
            type="text" 
            placeholder="Rechercher par destination ou N°..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-brand transition-colors font-medium"
          />
        </div>

        {/* Onglets de Statut de filtrage */}
        <div className="flex bg-slate-50 p-1 rounded-xl w-full md:w-auto overflow-x-auto">
          {['Tous', 'Planifié', 'Complet', 'Annulé'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer
                ${statusFilter === status 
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

      {/* COMPOSANT TABLEAU DE DONNÉES PARTAGÉ */}
      <Table headers={['N° Vol / Compagnie', 'Itinéraire', 'Date & Heure', 'Tarif de base', 'Remplissage', 'Statut', 'Actions']}>
        {filteredVols.length > 0 ? (
          filteredVols.map((vol, index) => (
            <tr key={index} className="hover:bg-slate-50/50 transition-colors">
              
              {/* N° Vol & Compagnie */}
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-900">{vol.id}</span>
                  <span className="text-[11px] text-slate-400 font-medium">{vol.company}</span>
                </div>
              </td>

              {/* Itinéraire */}
              <td className="px-6 py-4">
                <div className="font-bold text-slate-700 flex items-center gap-2">
                  <span>{vol.from.split(' ')[0]}</span>
                  <span className="text-slate-300 font-normal">➔</span>
                  <span className="text-brand">{vol.to.split(' ')[0]}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-medium">{vol.from} to {vol.to}</span>
              </td>

              {/* Date & Heure */}
              <td className="px-6 py-4">
                <div className="flex flex-col">
                  <span className="font-bold text-slate-800">{vol.date}</span>
                  <span className="text-[11px] text-slate-400 font-mono font-bold">{vol.time}</span>
                </div>
              </td>

              {/* Prix */}
              <td className="px-6 py-4">
                <span className="text-sm font-black text-slate-900">{vol.price}</span>
              </td>

              {/* Remplissage avec jauge visuelle miniature */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-3 w-32">
                  <span className="font-bold text-xs text-slate-700 shrink-0 w-8">{vol.capacity}</span>
                  <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${vol.status === 'Complet' ? 'bg-rose-500' : 'bg-brand'}`} 
                      style={{ width: vol.capacity }}
                    />
                  </div>
                </div>
              </td>

              {/* Statut tag */}
              <td className="px-6 py-4">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${vol.color}`}>
                  {vol.status.toUpperCase()}
                </span>
              </td>

              {/* Actions d'édition */}
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button className="px-2.5 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer">
                    Modifier
                  </button>
                </div>
              </td>

            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="7" className="text-center py-12 text-sm font-semibold text-slate-400 bg-white">
              Aucun vol ne correspond à vos critères.
            </td>
          </tr>
        )}
      </Table>

    </div>
  );
}