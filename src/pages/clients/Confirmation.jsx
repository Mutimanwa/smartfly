import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { CircleCheck, Plane, BedDouble, Download, ArrowRight, Clock } from 'lucide-react'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import CheckoutSteps from '../../components/shared/CheckoutSteps'
import useFetch from '../../hooks/useFetch'
import {
  formatCurrency,
  formatDate,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'

export default function Confirmation() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const { data: reservation, loading, error } = useFetch(id ? `/reservations/${id}` : null, {
    enabled: Boolean(id),
  })

  if (!id) {
    return (
      <div className="max-w-md mx-auto text-center py-20">
        <p className="text-sm font-bold text-slate-400 mb-4">Aucune réservation à afficher.</p>
        <Link to="/client/vols">
          <Button variant="brand">Réserver un voyage</Button>
        </Link>
      </div>
    )
  }

  if (loading) return <LoadingState label="Validation de votre réservation..." />
  if (error) return <ErrorState message={error} />

  const status = RESERVATION_STATUS[reservation.status] || RESERVATION_STATUS.pending
  const isSejour = Boolean(reservation.sejour)

  return (
    <div className="max-w-2xl mx-auto py-8 space-y-6 animate-scale-up">
      <CheckoutSteps current={3} />

      <div className="text-center">
        <div className="w-20 h-20 bg-emerald-50 text-emerald-500 border border-emerald-100 rounded-3xl mx-auto flex items-center justify-center mb-5">
          <CircleCheck className="w-9 h-9" />
        </div>
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Réservation enregistrée</h1>
        <p className="text-slate-500 text-xs font-semibold px-4 mt-2">
          Votre dossier a bien été créé. Vous serez notifié dès sa confirmation par notre équipe.
        </p>
      </div>

      <Card className="p-5 divide-y divide-slate-100 text-xs font-semibold">
        <div className="pb-3 flex items-center justify-between">
          <span className="text-slate-400">Référence dossier</span>
          <span className="font-mono font-black text-slate-900">{referenceOf(reservation)}</span>
        </div>

        <div className="py-3 flex items-center justify-between">
          <span className="text-slate-400">Prestation</span>
          <span className="inline-flex items-center gap-1.5 font-black text-slate-900">
            {isSejour ? (
              <BedDouble className="w-4 h-4 text-emerald-600" />
            ) : (
              <Plane className="w-4 h-4 text-brand" />
            )}
            {isSejour ? reservation.sejour?.title : `Vol ${reservation.vol?.flightNumber || ''}`}
          </span>
        </div>

        <div className="py-3 flex items-center justify-between">
          <span className="text-slate-400">Voyageurs</span>
          <span className="font-bold text-slate-700">{reservation.travelers}</span>
        </div>

        {reservation.vol && (
          <div className="py-3 flex items-center justify-between">
            <span className="text-slate-400">Départ</span>
            <span className="font-bold text-slate-700">
              {formatDate(reservation.vol.departureAt)}
            </span>
          </div>
        )}

        <div className="py-3 flex items-center justify-between">
          <span className="text-slate-400">Statut</span>
          <Badge variant={status.variant}>{status.label}</Badge>
        </div>

        <div className="pt-3 flex items-center justify-between">
          <span className="text-slate-400">Montant</span>
          <span className="font-black text-slate-900 text-base">
            {formatCurrency(reservation.total)}
          </span>
        </div>
      </Card>

      {reservation.status === 'pending' && (
        <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 text-amber-700 rounded-xl px-4 py-3 text-xs font-semibold">
          <Clock className="w-4 h-4 shrink-0 mt-0.5" />
          Votre réservation est en attente de confirmation par un administrateur. Vous pouvez suivre
          son statut depuis « Mes voyages ».
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="outline"
          icon={Download}
          className="flex-1"
          onClick={() => window.print()}
        >
          Imprimer le reçu
        </Button>
        <Button
          variant="brand"
          icon={ArrowRight}
          className="flex-1 flex-row-reverse"
          onClick={() => navigate('/client/voyages')}
        >
          Mes voyages
        </Button>
      </div>
    </div>
  )
}
