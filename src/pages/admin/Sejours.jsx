import { useState } from 'react';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Table from '../../components/shared/Table';

export default function Sejours() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sejours, setSejours] = useState([
    { id: 'SEJ-01', name: 'Stella Luxury Resort', location: 'Maldives', duration: '7 Nuits', price: '2 450€', stock: 5, status: 'Disponible', color: 'bg-emerald-50 text-emerald-600' },
    { id: 'SEJ-02', name: 'Riad Amir Premium', location: 'Marrakech', duration: '5 Nuits', price: '890€', stock: 12, status: 'Disponible', color: 'bg-emerald-50 text-emerald-600' },
    { id: 'SEJ-03', name: 'Park Hyatt & Shinkansen Pack', location: 'Tokyo', duration: '10 Nuits', price: '4 200€', stock: 0, status: 'Épuisé', color: 'bg-rose-50 text-rose-600' }
  ]);

  const [newSejour, setNewSejour] = useState({ name: '', location: '', duration: '', price: '', stock: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    const id = `SEJ-0${sejours.length + 1}`;
    const stockNum = parseInt(newSejour.stock) || 0;
    setSejours([...sejours, {
      id,
      ...newSejour,
      price: `${newSejour.price}€`,
      stock: stockNum,
      status: stockNum > 0 ? 'Disponible' : 'Épuisé',
      color: stockNum > 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
    }]);
    setIsModalOpen(false);
    setNewSejour({ name: '', location: '', duration: '', price: '', stock: '' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Gestion des Séjours</h1>
          <p className="text-slate-400 text-xs font-semibold">Gérez les hôtels partenaires, les offres exclusives et les disponibilités.</p>
        </div>
        <Button variant="brand" onClick={() => setIsModalOpen(true)} className="text-xs font-bold shadow-md px-5 py-3 flex items-center gap-2">
          <span>+</span> Créer un package
        </Button>
      </div>

      <Table headers={['Identifiant / Offre', 'Destination', 'Durée', 'Prix catalogue', 'Disponibilité', 'Statut']}>
        {sejours.map((sej, i) => (
          <tr key={i} className="hover:bg-slate-50/50 transition-colors">
            <td className="px-6 py-4"><div className="flex flex-col"><span className="font-bold text-slate-900">{sej.name}</span><span className="text-[10px] text-slate-400 font-mono">{sej.id}</span></div></td>
            <td className="px-6 py-4 font-bold text-slate-700">{sej.location}</td>
            <td className="px-6 py-4 text-xs font-semibold text-slate-500">{sej.duration}</td>
            <td className="px-6 py-4 font-black text-slate-900">{sej.price}</td>
            <td className="px-6 py-4 text-xs font-bold text-slate-600">{sej.stock} packs restants</td>
            <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${sej.color}`}>{sej.status.toUpperCase()}</span></td>
          </tr>
        ))}
      </Table>

      {/* Modal d'ajout calqué sur Séjours Ajouter.png */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl animate-fade-in border border-slate-100">
            <h3 className="text-lg font-black text-slate-900 mb-4">Ajouter un nouveau Package</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <Input label="Nom de l'Hôtel / Offre" id="name" placeholder="ex: Shanti Maurice Resort" value={newSejour.name} onChange={e => setNewSejour({...newSejour, name: e.target.value})} />
              <Input label="Destination (Ville, Pays)" id="location" placeholder="ex: Île Maurice" value={newSejour.location} onChange={e => setNewSejour({...newSejour, location: e.target.value})} />
              <div className="grid grid-cols-3 gap-3">
                <Input label="Durée" id="duration" placeholder="7 Nuits" value={newSejour.duration} onChange={e => setNewSejour({...newSejour, duration: e.target.value})} />
                <Input label="Prix (€)" id="price" placeholder="1200" value={newSejour.price} onChange={e => setNewSejour({...newSejour, price: e.target.value})} />
                <Input label="Stock" id="stock" placeholder="10" value={newSejour.stock} onChange={e => setNewSejour({...newSejour, stock: e.target.value})} />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-xs font-bold text-slate-500 hover:bg-slate-50 rounded-xl transition-colors">Annuler</button>
                <Button type="submit" variant="brand" className="text-xs font-bold px-4 py-2">Enregistrer l'offre</Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}