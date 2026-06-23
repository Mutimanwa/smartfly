import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function Paiement() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const itemId = searchParams.get('id');
  const type = searchParams.get('type');
  const total = parseFloat(searchParams.get('total')) || 0;

  const [loading, setLoading] = useState(false);

  const handlePay = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulation d'une latence réseau pour valider la transaction
    setTimeout(() => {
      setLoading(false);
      navigate('/client/confirmation');
    }, 2000);
  };

  return (
    <div className="max-w-6xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-12 animate-fade-in font-sans">

      {/* FORMULAIRE DE PAIEMENT (Gauche & Centre) */}
      <div className="lg:col-span-2 space-y-10">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Paiement Sécurisé</h1>
          <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-2">Protégé par cryptage de grade militaire (AES-256)</p>
        </div>

        <form onSubmit={handlePay} className="bg-white border border-slate-100 p-10 rounded-[40px] shadow-sm space-y-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">🔒</div>
            <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest">Coordonnées Bancaires</h3>
          </div>

          {/* Carte Visuelle Animée Giga Premium */}
          <div className="w-full max-w-lg h-60 bg-linear-to-br from-[#1e293b] via-[#0f172a] to-[#020617] rounded-[32px] p-8 text-white flex flex-col justify-between shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] group-hover:bg-indigo-500/20 transition-all duration-700" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-brand/5 rounded-full blur-[80px]" />

            <div className="flex justify-between items-start z-10">
              <div className="space-y-1">
                <span className="text-[10px] font-black tracking-[0.2em] text-slate-400">SMARTFLY PRIVATE BANK</span>
                <div className="flex gap-1">
                  <div className="w-8 h-5 bg-white/20 rounded-md"></div>
                  <div className="w-8 h-5 bg-white/10 rounded-md"></div>
                </div>
              </div>
              <span className="text-xl font-bold opacity-40 italic uppercase tracking-tighter">VISA PLATINUM</span>
            </div>

            <div className="z-10">
              <p className="text-2xl font-mono tracking-[0.3em] text-slate-200">•••• •••• •••• 4242</p>
            </div>

            <div className="flex justify-between items-end z-10">
              <div className="space-y-1">
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">PROPRIBÉTAIRE</p>
                <p className="text-sm font-black tracking-widest uppercase">SOPHIE MARCHAND</p>
              </div>
              <div className="text-right space-y-1">
                <p className="text-[9px] text-slate-500 uppercase font-black tracking-widest">FIN VALIDITÉ</p>
                <p className="text-sm font-black tracking-widest">12 / 28</p>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="space-y-6 pt-6">
            <Input label="NOM DU TITULAIRE" id="cardName" placeholder="SOPHIE MARCHAND" className="font-black uppercase tracking-widest" required />
            <Input label="NUMÉRO DE CARTE" id="cardNumber" placeholder="4242 4242 4242 4242" maxLength="19" className="font-mono tracking-widest" required />
            <div className="grid grid-cols-2 gap-6">
              <Input label="EXPIRATION" id="cardExpiry" placeholder="MM/AA" maxLength="5" required />
              <Input label="CVC / CVV" id="cardCvv" type="password" placeholder="•••" maxLength="3" required />
            </div>
          </div>

          <div className="pt-10 border-t border-slate-50 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 border border-slate-100 rounded-xl flex items-center justify-center p-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" />
              </div>
              <div className="w-10 h-10 border border-slate-100 rounded-xl flex items-center justify-center p-2">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="MC" />
              </div>
              <p className="text-[10px] font-black text-slate-300 uppercase tracking-widest ml-2">Tous les modes acceptés</p>
            </div>
            <Button type="submit" variant="brand" disabled={loading} className="w-full sm:w-auto px-12 py-4 font-black text-xs tracking-[0.2em] shadow-xl shadow-brand/20 hover:scale-105 transition-transform">
              {loading ? 'VALIDATION...' : 'CONFIRMER LES ' + total.toLocaleString() + ' €'}
            </Button>
          </div>
        </form>
      </div>

      {/* RÉCAPITULATIF DU PANIER (Droite) */}
      <div className="space-y-6 lg:pt-24">
        <div className="bg-white border border-slate-100 p-8 rounded-[40px] shadow-sm h-fit space-y-8">
          <h3 className="font-black text-slate-900 text-sm uppercase tracking-widest border-b border-slate-50 pb-4">Détails du paiement</h3>

          <div className="space-y-5">
            <div className="flex justify-between text-xs items-center">
              <span className="text-slate-400 font-bold uppercase tracking-tighter">Prestation principale</span>
              <span className="font-black text-slate-900 text-sm">{(total * 0.9).toFixed(2).toLocaleString()} €</span>
            </div>
            <div className="flex justify-between text-xs items-center">
              <span className="text-slate-400 font-bold uppercase tracking-tighter">Taxes & Frais</span>
              <span className="font-black text-slate-900 text-sm">{(total * 0.1).toFixed(2).toLocaleString()} €</span>
            </div>
            <div className="flex justify-between text-xs items-center">
              <span className="text-slate-400 font-bold uppercase tracking-tighter">Réduction Premium</span>
              <span className="text-emerald-600 font-black">- 0.00 €</span>
            </div>
          </div>

          <div className="border-t border-slate-50 pt-6 flex justify-between items-baseline">
            <span className="text-sm font-black text-slate-900 uppercase tracking-widest">À PAYER</span>
            <span className="text-4xl font-black text-brand tracking-tighter">{total.toLocaleString()} €</span>
          </div>

          <div className="bg-slate-50 p-6 rounded-3xl space-y-3">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Politique de remboursement</p>
            <p className="text-[10px] font-bold text-slate-600 leading-relaxed italic">Annulation gratuite jusqu'à 24h avant le départ pour les membres Gold et Platinum.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
