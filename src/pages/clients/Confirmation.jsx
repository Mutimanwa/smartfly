
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';

export default function Confirmation() {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto text-center py-12 space-y-6 animate-fade-in">
      
      {/* Animated Success Badge */}
      <div className="w-20 h-20 bg-emerald-50 text-emerald-500 border border-emerald-100 rounded-3xl mx-auto flex items-center justify-center text-3xl shadow-xs shadow-emerald-500/5">
        ✓
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Paiement validé !</h1>
        <p className="text-slate-500 text-xs font-semibold px-4">
          Votre commande a été traitée avec succès. Vos e-billets et votre reçu de paiement ont été envoyés par e-mail.
        </p>
      </div>

      {/* Fiche récapitulative compacte */}
      <div className="bg-white border border-slate-100 rounded-2xl p-5 text-left divide-y divide-slate-50 text-xs font-semibold shadow-xs">
        <div className="pb-3 flex justify-between">
          <span className="text-slate-400">Référence dossier</span>
          <span className="font-mono font-black text-slate-900">SMF-49021-XL</span>
        </div>
        <div className="py-3 flex justify-between">
          <span className="text-slate-400">Statut de la transaction</span>
          <span className="text-emerald-600 font-bold">Approuvé</span>
        </div>
        <div className="pt-3 flex justify-between">
          <span className="text-slate-400">Mode de facturation</span>
          <span className="text-slate-700">Visa •••• 4242</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        <button 
          onClick={() => window.print()} 
          className="flex-1 py-3 border border-slate-200 text-slate-600 hover:bg-slate-50 rounded-xl text-xs font-bold transition-colors cursor-pointer"
        >
          Télécharger le reçu (PDF)
        </button>
        <Button 
          variant="brand" 
          onClick={() => navigate('/client/dashboard')}
          className="flex-1 py-3 text-xs font-bold shadow-md shadow-brand/10"
        >
          Retour au tableau de bord
        </Button>
      </div>

    </div>
  );
}