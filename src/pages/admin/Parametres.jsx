import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

export default function Parametres() {
  return (
    <div className="space-y-6 max-w-2xl animate-fade-in">
      <div>
        <h1 className="text-2xl font-black text-slate-900">Paramètres de la Console</h1>
        <p className="text-slate-400 text-xs font-semibold">Configurez les variables d'ajustement globaux de l'agence SmartFly.</p>
      </div>

      <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs space-y-6">
        <div>
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Configuration financière</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Taux de commission fixe (%)" id="comm" type="number" defaultValue="7.5" />
            <Input label="Frais de dossier par passager (€)" id="frais" type="number" defaultValue="25" />
          </div>
        </div>

        <div className="border-t border-slate-50 pt-5">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">Préférences d'entreprise</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Raison sociale" id="rs" defaultValue="SmartFly Global Technologies" />
            <Input label="Email de support opérationnel" id="supportEmail" type="email" defaultValue="ops@smartfly.com" />
          </div>
        </div>

        <div className="border-t border-slate-50 pt-5 flex justify-end">
          <Button variant="brand" className="text-xs font-bold px-6 py-2.5 shadow-md shadow-brand/10">
            Enregistrer les modifications
          </Button>
        </div>
      </div>
    </div>
  );
}