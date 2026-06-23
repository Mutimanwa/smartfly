import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { api } from '../../services/api';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function Reservation() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const volId = searchParams.get('vol');
    const sejourId = searchParams.get('sejour');

    const [item, setItem] = useState(null);
    const [loading, setLoading] = useState(true);
    const [passengers, setPassengers] = useState([{ prenom: '', nom: '', email: '' }]);
    const [options, setOptions] = useState({ baggage: false, insurance: false });

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (volId) {
                    const data = await api.get(`/vols/${volId}`);
                    setItem({ ...data, type: 'vol' });
                } else if (sejourId) {
                    const data = await api.get(`/sejours/${sejourId}`);
                    setItem({ ...data, type: 'sejour' });
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [volId, sejourId]);

    const handleAddPassenger = () => {
        setPassengers([...passengers, { prenom: '', nom: '', email: '' }]);
    };

    const handleInputChange = (index, field, value) => {
        const newPassengers = [...passengers];
        newPassengers[index][field] = value;
        setPassengers(newPassengers);
    };

    const calculateTotal = () => {
        if (!item) return 0;
        const basePrice = item.price || 0;
        let total = basePrice * passengers.length;
        if (options.baggage) total += 50 * passengers.length;
        if (options.insurance) total += 30 * passengers.length;
        return total;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // On passe les infos au composant de paiement via state ou URL
        navigate(`/client/paiement?type=${item?.type}&id=${item?._id}&total=${calculateTotal()}`);
    };

    if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Préparation de votre dossier...</div>;
    if (!item) return <div className="p-8 text-rose-500 font-bold font-sans">Élément introuvable.</div>;

    return (
        <div className="max-w-5xl mx-auto p-6 space-y-8 animate-fade-in font-sans">
            <div className="flex justify-between items-end border-b border-slate-100 pb-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter">Votre Réservation</h1>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mt-1">Dernière étape avant l'aventure</p>
                </div>
                <div className="text-right">
                    <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest block mb-1 text-right">TOTAL ESTIMÉ</span>
                    <span className="text-4xl font-black text-slate-900 tracking-tighter">{calculateTotal().toLocaleString()}€</span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* FORMULAIRE PASSAGERS */}
                <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-8">
                    <div className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm space-y-6">
                        <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                            <span className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-lg">👥</span>
                            Détails des Voyageurs
                        </h2>

                        {passengers.map((p, i) => (
                            <div key={i} className="space-y-4 pt-4 border-t first:border-0 border-slate-50">
                                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Voyageur #{i + 1}</p>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <Input
                                        label="Prénom"
                                        value={p.prenom}
                                        onChange={(e) => handleInputChange(i, 'prenom', e.target.value)}
                                        placeholder="ex: Jean"
                                        required
                                    />
                                    <Input
                                        label="Nom"
                                        value={p.nom}
                                        onChange={(e) => handleInputChange(i, 'nom', e.target.value)}
                                        placeholder="ex: Dupont"
                                        required
                                    />
                                </div>
                                <Input
                                    label="Email (Optionnel)"
                                    type="email"
                                    value={p.email}
                                    onChange={(e) => handleInputChange(i, 'email', e.target.value)}
                                    placeholder="ex: jean.dupont@email.com"
                                />
                            </div>
                        ))}

                        <button
                            type="button"
                            onClick={handleAddPassenger}
                            className="w-full py-4 border-2 border-dashed border-slate-100 rounded-2xl text-slate-400 font-black text-xs uppercase tracking-widest hover:bg-slate-50 hover:border-slate-200 transition-all"
                        >
                            + Ajouter un voyageur
                        </button>
                    </div>

                    {/* OPTIONS */}
                    <div className="bg-white rounded-[32px] border border-slate-100 p-8 shadow-sm space-y-6">
                        <h2 className="text-xl font-black text-slate-900 flex items-center gap-3">
                            <span className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-lg">✨</span>
                            Options & Services
                        </h2>

                        <div className="space-y-4">
                            <label className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl cursor-pointer hover:bg-slate-50 transition-all">
                                <div className="flex items-center gap-4">
                                    <input
                                        type="checkbox"
                                        checked={options.baggage}
                                        onChange={(e) => setOptions({ ...options, baggage: e.target.checked })}
                                        className="w-5 h-5 rounded-lg accent-indigo-600"
                                    />
                                    <div>
                                        <p className="text-sm font-black text-slate-800">Bagage Cabine + Soute (23kg)</p>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Recommandé pour les longs séjours</p>
                                    </div>
                                </div>
                                <span className="text-sm font-black text-slate-900">+50€</span>
                            </label>

                            <label className="flex items-center justify-between p-4 border border-slate-100 rounded-2xl cursor-pointer hover:bg-slate-50 transition-all">
                                <div className="flex items-center gap-4">
                                    <input
                                        type="checkbox"
                                        checked={options.insurance}
                                        onChange={(e) => setOptions({ ...options, insurance: e.target.checked })}
                                        className="w-5 h-5 rounded-lg accent-indigo-600"
                                    />
                                    <div>
                                        <p className="text-sm font-black text-slate-800">Assurance Annulation Premium</p>
                                        <p className="text-[10px] font-bold text-slate-400 uppercase">Remboursement intégral sous 48h</p>
                                    </div>
                                </div>
                                <span className="text-sm font-black text-slate-900">+30€</span>
                            </label>
                        </div>
                    </div>

                    <div className="flex justify-between items-center bg-slate-900 p-8 rounded-[40px] text-white shadow-xl shadow-slate-200">
                        <div>
                            <p className="text-[10px] font-black opacity-60 uppercase tracking-widest">En cliquant ci-dessous, vous acceptez les CGV</p>
                            <h3 className="text-xl font-black">Paiement Sécurisé</h3>
                        </div>
                        <Button type="submit" className="bg-white text-slate-900 px-10 py-4 rounded-2xl font-black text-xs tracking-widest hover:scale-105 transition-transform active:scale-95">
                            CONTINUER VERS LE PAIEMENT
                        </Button>
                    </div>
                </form>

                {/* RÉCAPITULATIF À DROITE */}
                <div className="space-y-6">
                    <div className="bg-white rounded-[32px] border border-slate-100 overflow-hidden shadow-sm sticky top-6">
                        <div className="h-40 relative">
                            <img
                                src={item.image || (item.type === 'vol' ? 'https://images.unsplash.com/photo-1436491865332-7a61a109c05e?auto=format&fit=crop&w=800&q=80' : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80')}
                                className="w-full h-full object-cover"
                                alt="Overview"
                            />
                            <div className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent" />
                            <span className="absolute bottom-4 left-4 bg-white/20 backdrop-blur-md text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">
                                {item.type === 'vol' ? '✈️ Vol Direct' : '🏨 Séjour'}
                            </span>
                        </div>
                        <div className="p-6 space-y-6">
                            <div>
                                <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight">
                                    {item.title || `${item.departureCity || ''} ➞ ${item.destination || ''}`}
                                </h3>
                                <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase">
                                    {item.location || item.flightNumber || ''}
                                </p>
                            </div>

                            <div className="space-y-4 pt-6 border-t border-slate-50">
                                <div className="flex justify-between text-xs font-bold">
                                    <span className="text-slate-400 uppercase tracking-tighter">Prix de base</span>
                                    <span className="text-slate-900">{(item.price || 0).toLocaleString()}€</span>
                                </div>
                                <div className="flex justify-between text-xs font-bold">
                                    <span className="text-slate-400 uppercase tracking-tighter">Voyageurs</span>
                                    <span className="text-slate-900">x{passengers.length}</span>
                                </div>
                                {options.baggage && (
                                    <div className="flex justify-between text-xs font-bold text-indigo-600">
                                        <span className="uppercase tracking-tighter">Options Bagages</span>
                                        <span>+{(50 * passengers.length).toLocaleString()}€</span>
                                    </div>
                                )}
                                {options.insurance && (
                                    <div className="flex justify-between text-xs font-bold text-indigo-600">
                                        <span className="uppercase tracking-tighter">Assurance Premium</span>
                                        <span>+{(30 * passengers.length).toLocaleString()}€</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
