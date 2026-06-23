import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { api } from '../../services/api';

export default function DetailVoyage() {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const reservationId = searchParams.get('id');

    const [reservation, setReservation] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!reservationId) return;
        api.get(`/reservations/${reservationId}`)
            .then(data => setReservation(data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    }, [reservationId]);

    if (loading) return <div className="p-8 text-slate-400 font-bold font-sans">Récupération de votre dossier voyage...</div>;
    if (!reservation) return <div className="p-8 text-rose-500 font-bold font-sans text-center">Voyage introuvable.</div>;

    return (
        <div className="max-w-4xl mx-auto p-6 space-y-10 animate-fade-in font-sans">
            {/* HEADER : STATUS & QUICK ACTION */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 bg-white p-8 rounded-[40px] border border-slate-100 shadow-xs">
                <div className="space-y-1">
                    <div className="flex items-center gap-3">
                        <h1 className="text-2xl font-black text-slate-900 tracking-tighter">
                            {reservation.sejour?.title || `Vol vers ${reservation.vol?.destination}`}
                        </h1>
                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${reservation.status === 'confirmed' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                            }`}>
                            ● {reservation.status}
                        </span>
                    </div>
                    <p className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                        Référence : <span className="text-slate-600">SMF-{reservation._id.slice(-6).toUpperCase()}</span>
                    </p>
                </div>
                <button className="bg-slate-900 text-white px-6 py-3 rounded-2xl font-black text-xs tracking-widest hover:bg-black transition-all flex items-center gap-2">
                    📄 TÉLÉCHARGER LA FACTURE
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

                {/* COLONNE GAUCHE : ITINÉRAIRE & HÉBERGEMENT */}
                <div className="lg:col-span-2 space-y-10">

                    {/* VOL */}
                    {reservation.vol && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                                <span className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center">✈️</span>
                                Votre Itinéraire de Vol
                            </h2>
                            <div className="bg-white border border-slate-100 rounded-[32px] p-8 space-y-8 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-5">
                                    <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" /></svg>
                                </div>

                                <div className="flex justify-between items-center relative">
                                    <div className="space-y-2">
                                        <p className="text-[40px] font-black text-slate-900 tracking-tighter leading-none">{reservation.vol.departureCity.slice(0, 3).toUpperCase()}</p>
                                        <p className="text-xs font-bold text-slate-400">{reservation.vol.departureCity}</p>
                                        <p className="text-xs font-black text-indigo-600">08:30 AM</p>
                                    </div>
                                    <div className="flex-1 px-8 flex flex-col items-center gap-2">
                                        <div className="w-full h-px bg-slate-100 relative">
                                            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 bg-white px-2 text-slate-300">✈️</div>
                                        </div>
                                        <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">VOL DIRECT</span>
                                    </div>
                                    <div className="space-y-2 text-right">
                                        <p className="text-[40px] font-black text-slate-900 tracking-tighter leading-none">{reservation.vol.destination.slice(0, 3).toUpperCase()}</p>
                                        <p className="text-xs font-bold text-slate-400">{reservation.vol.destination}</p>
                                        <p className="text-xs font-black text-indigo-600">11:45 AM</p>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-50">
                                    <div className="p-4 bg-slate-50/50 rounded-2xl">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">NUMÉRO DE VOL</p>
                                        <p className="text-sm font-black text-slate-900">{reservation.vol.flightNumber}</p>
                                    </div>
                                    <div className="p-4 bg-slate-50/50 rounded-2xl">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">CABINE</p>
                                        <p className="text-sm font-black text-slate-900">Premium Economy</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* SÉJOUR */}
                    {reservation.sejour && (
                        <div className="space-y-6">
                            <h2 className="text-lg font-black text-slate-900 uppercase tracking-tight flex items-center gap-3">
                                <span className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">🏨</span>
                                Hébergement & Détails
                            </h2>
                            <div className="bg-white border border-slate-100 rounded-[32px] p-8 flex flex-col md:flex-row gap-8">
                                <img
                                    src={reservation.sejour.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80'}
                                    className="w-full md:w-48 h-48 rounded-[24px] object-cover"
                                    alt="Hotel"
                                />
                                <div className="flex-1 space-y-6">
                                    <div>
                                        <h3 className="text-xl font-black text-slate-900 tracking-tight">{reservation.sejour.title}</h3>
                                        <p className="text-xs font-bold text-slate-400 flex items-center gap-1 mt-1">📍 {reservation.sejour.location}</p>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6 pb-6 shadow-xs border-b border-slate-100">
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CLÉ EN MAIN</p>
                                            <p className="text-sm font-bold text-slate-700">PENSION COMPLÈTE</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">CATÉGORIE</p>
                                            <p className="text-sm font-bold text-slate-700">LUXE 5★</p>
                                        </div>
                                    </div>
                                    <button className="text-xs font-black text-indigo-600 hover:text-indigo-800 transition-colors uppercase tracking-widest">
                                        Voir le guide de l'établissement →
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* COLONNE DROITE : RÉSUMÉ FINANCIER & PASSAGERS */}
                <div className="space-y-10">
                    {/* PASSAGERS */}
                    <div className="space-y-6">
                        <h2 className="text-sm font-black text-slate-900 uppercase tracking-widest">Passagers</h2>
                        <div className="bg-white border border-slate-100 rounded-[32px] p-6 space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-black text-[10px]">SM</div>
                                <div>
                                    <p className="text-xs font-black text-slate-900">Sophie Marchand</p>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">TITULAIRE</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* TOTAL */}
                    <div className="bg-slate-900 rounded-[40px] p-8 text-white space-y-6 shadow-2xl shadow-indigo-200/50">
                        <h3 className="text-xs font-black uppercase tracking-widest opacity-60">Récapitulatif Financier</h3>
                        <div className="space-y-3">
                            <div className="flex justify-between text-xs font-bold">
                                <span className="opacity-60">PRIX HT</span>
                                <span>{((reservation?.total || 0) * 0.8).toLocaleString()}€</span>
                            </div>
                            <div className="flex justify-between text-xs font-bold">
                                <span className="opacity-60">TAXES (20%)</span>
                                <span>{((reservation?.total || 0) * 0.2).toLocaleString()}€</span>
                            </div>
                            <div className="pt-4 border-t border-white/10 flex justify-between items-baseline">
                                <span className="text-xs font-black">TOTAL TTC</span>
                                <span className="text-3xl font-black">{(reservation?.total || 0).toLocaleString()}€</span>
                            </div>
                        </div>
                        <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                            <p className="text-[10px] font-black uppercase tracking-widest opacity-80 mb-1">MÉTHODE DE PAIEMENT</p>
                            <p className="text-xs font-bold">VISA •••• 4242</p>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate('/client/dashboard')}
                        className="w-full py-4 rounded-2xl border border-slate-200 text-slate-400 font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all"
                    >
                        RETOUR AU DASHBOARD
                    </button>
                </div>

            </div>
        </div>
    );
}
