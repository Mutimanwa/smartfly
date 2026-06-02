import { useState } from 'react';
import Table from '../../components/shared/Table';

export default function Reservations() {
//   const [actionsLog, setActionsLog] = useState([]);
  const [resData, setResData] = useState([
    { id: 'RES-991A', client: 'Sophie Marchand', service: 'Vol CDG ➔ HND', date: '02 Juin 2026', total: '850€', status: 'En attente', color: 'bg-amber-50 text-amber-600 border-amber-200' },
    { id: 'RES-992B', client: 'Thomas Dubois', service: 'Stella Luxury Resort', date: '30 Mai 2026', total: '2 450€', status: 'Approuvé', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
    { id: 'RES-993C', client: 'Marie Courtois', service: 'Vol BRU ➔ BJM Pack', date: '28 Mai 2026', total: '1 100€', status: 'Approuvé', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' }
  ]);

  const updateStatus = (id, newStatus, color) => {
    setResData(resData.map(res => res.id === id ? { ...res, status: newStatus, color } : res));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Suivi des Réservations</h1>
        <p className="text-slate-400 text-xs font-semibold">Validez les demandes d'options, émettez les billets électroniques et suivez les dossiers.</p>
      </div>

      <Table headers={['ID / Voyageur', 'Prestation demandée', 'Date d\'achat', 'Montant', 'Statut', 'Actions rapides']}>
        {resData.map((res, i) => (
          <tr key={i} className="hover:bg-slate-50/50 transition-colors">
            <td className="px-6 py-4"><div className="flex flex-col"><span className="font-bold text-slate-900">{res.client}</span><span className="text-[10px] text-slate-400 font-mono font-bold">{res.id}</span></div></td>
            <td className="px-6 py-4 font-semibold text-slate-700 text-xs">{res.service}</td>
            <td className="px-6 py-4 text-slate-400 font-semibold text-xs">{res.date}</td>
            <td className="px-6 py-4 font-black text-slate-900 text-sm">{res.total}</td>
            <td className="px-6 py-4"><span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border ${res.color}`}>{res.status}</span></td>
            <td className="px-6 py-4">
              {res.status === 'En attente' ? (
                <div className="flex gap-2">
                  <button onClick={() => updateStatus(res.id, 'Approuvé', 'bg-emerald-50 text-emerald-600 border-emerald-200')} className="px-2.5 py-1 bg-emerald-600 text-white rounded-lg text-[11px] font-bold shadow-xs hover:bg-emerald-700 transition-colors cursor-pointer">Confirmer</button>
                  <button onClick={() => updateStatus(res.id, 'Refusé', 'bg-rose-50 text-rose-600 border-rose-200')} className="px-2.5 py-1 border border-slate-200 text-slate-600 rounded-lg text-[11px] font-bold hover:bg-slate-50 transition-colors cursor-pointer">Rejeter</button>
                </div>
              ) : (
                <span className="text-[11px] text-slate-400 font-bold italic">Aucune action requise</span>
              )}
            </td>
          </tr>
        ))}
      </Table>
    </div>
  );
}