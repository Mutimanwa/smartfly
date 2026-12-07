import { useNavigate, useParams } from 'react-router-dom'
import {
  Plane,
  BedDouble,
  MapPin,
  Download,
  ArrowLeft,
  Users,
  Clock,
  ShieldCheck,
  Luggage,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Card from '../../components/ui/Card'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import {
  formatCurrency,
  formatDate,
  formatTime,
  formatDuration,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'

export default function DetailVoyage() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { data: reservation, loading, error } = useFetch(`/reservations/${id}`)

  if (loading) return <LoadingState label="Récupération de votre dossier voyage..." />
  if (error) return <ErrorState message={error} />

  const status = RESERVATION_STATUS[reservation.status] || RESERVATION_STATUS.pending
  const vol = reservation.vol
  const sejour = reservation.sejour

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
      <button
        type="button"
        onClick={() => navigate('/client/voyages')}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 transition-colors"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Mes voyages
      </button>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl border border-slate-200/70 shadow-sm">
        <div>
          <div className="flex items-center gap-3 flex-wrap">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">
              {sejour?.title || `Vol vers ${vol?.destination || '—'}`}
            </h1>
            <Badge variant={status.variant}>{status.label}</Badge>
          </div>
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mt-1">
            Référence :{' '}
            <span className="text-slate-600 font-mono">{referenceOf(reservation)}</span>
          </p>
        </div>
        <Button variant="outline" icon={Download} onClick={() => window.print()}>
          Télécharger la facture
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {vol && (
            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-5">
                <span className="w-8 h-8 rounded-lg bg-brand-light text-brand flex items-center justify-center">
                  <Plane className="w-4 h-4" />
                </span>
                Itinéraire de vol
              </h2>

              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-3xl font-black text-slate-900 leading-none">
                    {(vol.departureCity || '').slice(0, 3).toUpperCase()}
                  </p>
                  <p className="text-xs font-bold text-slate-400 mt-1">{vol.departureCity}</p>
                  <p className="text-xs font-black text-brand mt-1">{formatTime(vol.departureAt)}</p>
                </div>
                <div className="flex-1 px-4 flex flex-col items-center gap-1">
                  <span className="text-[10px] font-bold text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {formatDuration(vol.departureAt, vol.arrivalAt)}
                  </span>
                  <div className="w-full h-px bg-slate-200 relative">
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-white px-2 text-brand">
                      <Plane className="w-4 h-4" />
                    </span>
                  </div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    {vol.flightNumber}
                  </span>
                </div>
                <div className="text-right">
                  <p className="text-3xl font-black text-slate-900 leading-none">
                    {(vol.destination || '').slice(0, 3).toUpperCase()}
                  </p>
                  <p className="text-xs font-bold text-slate-400 mt-1">{vol.destination}</p>
                  <p className="text-xs font-black text-brand mt-1">{formatTime(vol.arrivalAt)}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-6 mt-6 border-t border-slate-100">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Date</p>
                  <p className="text-xs font-black text-slate-900 mt-0.5">
                    {formatDate(vol.departureAt)}
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Porte</p>
                  <p className="text-xs font-black text-slate-900 mt-0.5">{vol.gate || '—'}</p>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    Appareil
                  </p>
                  <p className="text-xs font-black text-slate-900 mt-0.5">{vol.aircraft || '—'}</p>
                </div>
              </div>
            </Card>
          )}

          {sejour && (
            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-5">
                <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                  <BedDouble className="w-4 h-4" />
                </span>
                Hébergement
              </h2>
              <div className="flex flex-col sm:flex-row gap-5">
                <img
                  src={
                    sejour.image ||
                    'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80'
                  }
                  alt={sejour.title}
                  className="w-full sm:w-40 h-40 rounded-2xl object-cover"
                />
                <div className="flex-1 space-y-3">
                  <div>
                    <h3 className="text-lg font-black text-slate-900">{sejour.title}</h3>
                    <p className="flex items-center gap-1 text-xs font-bold text-slate-400 mt-1">
                      <MapPin className="w-3.5 h-3.5" /> {sejour.location}
                    </p>
                  </div>
                  {sejour.description && (
                    <p className="text-xs font-semibold text-slate-500 leading-relaxed">
                      {sejour.description}
                    </p>
                  )}
                </div>
              </div>
            </Card>
          )}

          {reservation.passengers?.length > 0 && (
            <Card className="p-6">
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-4">
                <Users className="w-4 h-4 text-brand" /> Passagers
              </h2>
              <div className="space-y-3">
                {reservation.passengers.map((passenger, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-black text-[10px]">
                      {(passenger.firstName?.[0] || '') + (passenger.lastName?.[0] || '')}
                    </div>
                    <div>
                      <p className="text-xs font-black text-slate-900">
                        {passenger.firstName} {passenger.lastName}
                      </p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">
                        {index === 0 ? 'Titulaire' : 'Accompagnant'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-navy rounded-2xl p-6 text-white space-y-5">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-white/60">
              Récapitulatif financier
            </h3>
            <div className="space-y-3 text-xs font-bold">
              <div className="flex items-center justify-between">
                <span className="text-white/60 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5" /> Voyageurs
                </span>
                <span>{reservation.travelers}</span>
              </div>
              {reservation.options?.baggage && (
                <div className="flex items-center justify-between">
                  <span className="text-white/60 flex items-center gap-1.5">
                    <Luggage className="w-3.5 h-3.5" /> Bagages
                  </span>
                  <span>Inclus</span>
                </div>
              )}
              {reservation.options?.insurance && (
                <div className="flex items-center justify-between">
                  <span className="text-white/60 flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" /> Assurance
                  </span>
                  <span>Incluse</span>
                </div>
              )}
              <div className="pt-3 mt-3 border-t border-white/10 flex items-baseline justify-between">
                <span className="text-[10px] font-black uppercase">Total</span>
                <span className="text-2xl font-black">{formatCurrency(reservation.total)}</span>
              </div>
            </div>
            <div className="bg-white/10 rounded-xl p-3">
              <p className="text-[9px] font-black uppercase tracking-widest text-white/60 mb-0.5">
                Statut du dossier
              </p>
              <p className="text-xs font-bold">{status.label}</p>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full"
            icon={ArrowLeft}
            onClick={() => navigate('/client/dashboard')}
          >
            Retour au tableau de bord
          </Button>
        </div>
      </div>
    </div>
  )
}
