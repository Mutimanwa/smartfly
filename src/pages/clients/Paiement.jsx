import  { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function Paiement() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const flightId = searchParams.get('flight') || 'SF-102';
  const [loading, setLoading] = useState(false);

  const handlePay = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulation d'une latence réseau pour valider la transaction
    setTimeout(() => {
      setLoading(false);
      navigate('/client/confirmation');
    }, 1500);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
      
      {/* FORMULAIRE DE PAIEMENT (Gauche & Centre) */}
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Finalisez votre réservation</h1>
          <p className="text-slate-400 text-xs font-semibold">Paiement sécurisé crypté de bout en bout.</p>
        </div>

        <form onSubmit={handlePay} className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Mode de paiement</h3>
          
          {/* Carte Visuelle Animée */}
          <div className="w-full max-w-sm h-48 bg-linear-to-br from-slate-900 to-indigo-950 rounded-2xl p-6 text-white flex flex-col justify-between shadow-lg relative overflow-hidden">
            <div className="absolute right-0 bottom-0 w-32 h-32 bg-brand/10 rounded-full blur-2xl pointer-events-none" />
            <div className="flex justify-between items-start">
              <span className="text-sm font-black italic tracking-tight">SmartFly Platinum</span>
              <span className="text-xl font-bold">💳</span>
            </div>
            <p className="text-lg font-mono tracking-widest text-slate-200">•••• •••• •••• 4242</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-[9px] text-slate-400 uppercase font-bold">Titulaire</p>
                <p className="text-xs font-bold tracking-wide">Julien L.</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-slate-400 uppercase font-bold">Validité</p>
                <p className="text-xs font-bold tracking-wide">12/29</p>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-4 pt-4">
            <Input label="Nom complet sur la carte" id="cardName" placeholder="Julien Lahaye" required />
            <Input label="Numéro de carte bancaire" id="cardNumber" placeholder="4242 4242 4242 4242" maxLength="19" required />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Date d'expiration" id="cardExpiry" placeholder="MM/AA" maxLength="5" required />
              <Input label="Code de sécurité (CVV)" id="cardCvv" type="password" placeholder="•••" maxLength="3" required />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
            <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1.5">
              🔒 Vos données bancaires sont cryptées (SSL)
            </span>
            <Button type="submit" variant="brand" disabled={loading} className="px-6 py-2.5 font-bold text-xs shadow-md shadow-brand/10">
              {loading ? 'Traitement en cours...' : 'Confirmer le paiement'}
            </Button>
          </div>
        </form>
      </div>

      {/* RÉCAPITULATIF DU PANIER (Droite) */}
      <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm h-fit space-y-6">
        <h3 className="font-bold text-slate-800 text-sm border-b border-slate-50 pb-3">Résumé de la commande</h3>
        
        <div className="space-y-4">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-semibold">Billet d'avion ({flightId})</span>
            <span className="font-black text-slate-900">850,00 €</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-semibold">Taxes d'aéroport</span>
            <span className="font-black text-slate-900">42,50 €</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500 font-semibold">Frais de dossier</span>
            <span className="text-emerald-600 font-bold">Gratuit</span>
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 flex justify-between items-baseline">
          <span className="text-xs font-black text-slate-800">Montant total</span>
          <span className="text-xl font-black text-brand">892,50 €</span>
        </div>
      </div>

    </div>
  );
}