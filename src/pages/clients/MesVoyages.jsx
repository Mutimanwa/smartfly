import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plane, BedDouble, ArrowRight, Luggage, Ban } from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Tabs from '../../components/ui/Tabs'
import PageHeader from '../../components/shared/PageHeader'
import EmptyState from '../../components/shared/EmptyState'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import {
  formatCurrency,
  formatDate,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'
import { api } from '../../services/api'

const TABS = [
  { value: 'all', label: 'Tous' },
  { value: 'upcoming', label: 'À venir' },
  { value: 'cancelled', label: 'Annulés' },
]

export default function MesVoyages() {
  const navigate = useNavigate()
  const { data, loading, error, reload, setData } = useFetch('/reservations/me')
  const [tab, setTab] = useState('all')
  const [cancelling, setCancelling] = useState(null)

  const reservations = useMemo(() => {
    const list = data || []
    if (tab === 'cancelled') return list.filter((r) => r.status === 'cancelled')
    if (tab === 'upcoming') return list.filter((r) => r.status !== 'cancelled')
    return list
  }, [data, tab])

  const handleCancel = async (reservation) => {
    if (!window.confirm(`Annuler la réservation ${referenceOf(reservation)} ?`)) return
    setCancelling(reservation._id)
    try {
      const updated = await api.patch(`/reservations/${reservation._id}/cancel`, {})
      setData((prev) =>
        (prev || []).map((r) => (r._id === reservation._id ? { ...r, ...updated } : r))
      )
    } catch (err) {
      window.alert(err?.message || "Impossible d'annuler cette réservation.")
    } finally {
      setCancelling(null)
    }
  }

  if (loading) return <LoadingState label="Récupération de vos voyages..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Mes voyages"
        breadcrumb={['Espace voyageur', 'Mes voyages']}
        subtitle="Gérez vos réservations en cours et retrouvez vos souvenirs."
        actions={<Tabs tabs={TABS} value={tab} onChange={setTab} />}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {reservations.map((reservation) => {
          const status = RESERVATION_STATUS[reservation.status] || RESERVATION_STATUS.pending
          return (
            <div
              key={reservation._id}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-sm hover:shadow-lg transition-all flex flex-col"
            >
              <div className="h-44 relative overflow-hidden">
                <img
                  src={
                    reservation.sejour?.image ||
                    'https://images.unsplash.com/photo-1436491865332-7a61a109c05e?auto=format&fit=crop&w=800&q=80'
                  }
                  alt={reservation.sejour?.title || reservation.vol?.destination}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-navy/60 to-transparent" />
                <div className="absolute top-3 right-3">
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-[10px] font-black text-white/70 uppercase tracking-widest">
                    {referenceOf(reservation)}
                  </p>
                  <h2 className="text-base font-black text-white leading-tight mt-0.5">
                    {reservation.sejour?.title || `Vol vers ${reservation.vol?.destination || '—'}`}
                  </h2>
                </div>
              </div>

              <div className="p-5 flex-1 flex flex-col">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Réservé le {formatDate(reservation.createdAt)}
                </p>

                <div className="my-4 space-y-3">
                  {reservation.vol && (
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-brand-light text-brand flex items-center justify-center">
                        <Plane className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          Vol {reservation.vol.flightNumber}
                        </p>
                        <p className="text-xs font-bold text-slate-700">
                          {reservation.vol.departureCity} — {reservation.vol.destination}
                        </p>
                      </div>
                    </div>
                  )}
                  {reservation.sejour && (
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                        <BedDouble className="w-4 h-4" />
                      </span>
                      <div>
                        <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          Hébergement
                        </p>
                        <p className="text-xs font-bold text-slate-700">
                          {reservation.sejour.location}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-base font-black text-slate-900">
                    {formatCurrency(reservation.total)}
                  </span>
                  <div className="flex items-center gap-2">
                    {reservation.status !== 'cancelled' && (
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={Ban}
                        loading={cancelling === reservation._id}
                        onClick={() => handleCancel(reservation)}
                        title="Annuler la réservation"
                      />
                    )}
                    <Button
                      variant="dark"
                      size="sm"
                      icon={ArrowRight}
                      className="flex-row-reverse"
                      onClick={() => navigate(`/client/voyages/${reservation._id}`)}
                    >
                      Détails
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {reservations.length === 0 && (
        <EmptyState
          icon={Luggage}
          title="Aucun voyage dans cette catégorie"
          description="Réservez votre prochain voyage et il apparaîtra ici automatiquement."
          action={
            <Button variant="brand" icon={Plane} onClick={() => navigate('/client/vols')}>
              Réserver un vol
            </Button>
          }
        />
      )}
    </div>
  )
}
