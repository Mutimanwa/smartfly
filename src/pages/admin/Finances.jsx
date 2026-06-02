import Table from '../../components/shared/Table';

export default function Finances() {
  const transactions = [
    { ref: 'TX-4501', client: 'Sophie Marchand', method: 'Visa Premium', type: 'Encaissé', amount: '+850,00 €', date: 'Aujourd\'hui', color: 'text-emerald-600' },
    { ref: 'TX-4502', client: 'Thomas Dubois', method: 'Mastercard Gold', type: 'Encaissé', amount: '+2 450,00 €', date: 'Hier', color: 'text-emerald-600' },
    { ref: 'TX-4503', client: 'Remboursement Client', method: 'Virement bancaire', type: 'Décaissé', amount: '-410,00 €', date: '29 Mai 2026', color: 'text-rose-600' }
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Suivi Financier</h1>
        <p className="text-slate-400 text-xs font-semibold">Chiffre d'affaires global, flux de trésorerie et historique comptable des ventes.</p>
      </div>

      {/* KPI Financial Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Chiffre d'Affaires (Mois)</p>
          <p className="text-3xl font-black text-slate-900 mt-2">48 920 €</p>
          <span className="text-[10px] text-emerald-600 font-bold mt-1 inline-block">↑ +14.2% vs mois dernier</span>
        </div>
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Encaissé sur SmartFly</p>
          <p className="text-3xl font-black text-brand mt-2">342 500 €</p>
          <span className="text-[10px] text-slate-400 font-medium mt-1 inline-block">Volume d'achat cumulé</span>
        </div>
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Commissions Partenaires</p>
          <p className="text-3xl font-black text-slate-900 mt-2">12 450 €</p>
          <span className="text-[10px] text-indigo-600 font-bold mt-1 inline-block">Net net agence</span>
        </div>
      </div>

      {/* Flux de Transactions */}
      <div className="bg-white border border-slate-100 rounded-2xl shadow-xs overflow-hidden">
        <div className="p-5 border-b border-slate-50"><h3 className="font-bold text-slate-800 text-sm">Grand livre des transactions récentes</h3></div>
        <Table headers={['Référence Flux', 'Émetteur / Tiers', 'Méthode', 'Date de valeur', 'Type', 'Montant Net']}>
          {transactions.map((tx, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-colors text-xs font-semibold">
              <td className="px-6 py-4 font-mono font-bold text-slate-400">{tx.ref}</td>
              <td className="px-6 py-4 text-slate-900 font-bold">{tx.client}</td>
              <td className="px-6 py-4 text-slate-500">{tx.method}</td>
              <td className="px-6 py-4 text-slate-400">{tx.date}</td>
              <td className="px-6 py-4"><span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${tx.type === 'Encaissé' ? 'bg-emerald-50 text-emerald-600':'bg-rose-50 text-rose-600'}`}>{tx.type.toUpperCase()}</span></td>
              <td className={`px-6 py-4 text-sm font-black text-right ${tx.color}`}>{tx.amount}</td>
            </tr>
          ))}
        </Table>
      </div>
    </div>
  );
}