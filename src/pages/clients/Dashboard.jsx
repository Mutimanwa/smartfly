import { Link } from 'react-router-dom'
import {
  Plane,
  BedDouble,
  Wallet,
  Clock,
  Search,
  ArrowRight,
  CalendarCheck,
  CreditCard,
  Headset,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import EmptyState from '../../components/shared/EmptyState'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { useAuth } from '../../context/auth'
import {
  formatCurrency,
  formatShortDate,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'

export default function ClientDashboard() {
  const { user } = useAuth()
  const { data: reservations, loading, error, reload } = useFetch('/reservations/me')

  if (loading) return <LoadingState label="Chargement de votre espace..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const list = reservations || []
  const totalSpent = list
    .filter((r) => r.status !== 'cancelled')
    .reduce((sum, r) => sum + (r.total || 0), 0)
  const confirmedTrips = list.filter((r) => r.status === 'confirmed')
  const pendingTrips = list.filter((r) => r.status === 'pending')
  const nextTrip = [...list]
    .filter((r) => r.status !== 'cancelled')
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .find((r) => r.vol || r.sejour)

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title={`Bonjour, ${user?.name?.split(' ')[0] || 'Voyageur'}`}
        subtitle="Ravi de vous revoir sur SmartFly. Voici l'essentiel de vos voyages."
        actions={
          <>
            <Link to="/client/vols">
              <Button variant="brand" icon={Plane}>Réserver un vol</Button>
            </Link>
            <Link to="/client/sejours">
              <Button variant="outline" icon={BedDouble}>Réserver un séjour</Button>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Voyages réservés"
          value={list.length}
          icon={Plane}
          description={`${confirmedTrips.length} confirmé(s)`}
          iconBg="bg-brand-light text-brand"
        />
        <StatCard
          title="En attente"
          value={pendingTrips.length}
          icon={Clock}
          description="En cours de validation"
          iconBg="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Dépenses totales"
          value={formatCurrency(totalSpent)}
          icon={Wallet}
          description="Hors annulations"
          iconBg="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Assistance"
          value="24/7"
          icon={Headset}
          description="Toujours disponible"
          iconBg="bg-slate-100 text-slate-600"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm p-6">
            <div className="flex items-center gap-2 mb-5">
              <div className="p-2 bg-brand-light text-brand rounded-lg">
                <Search className="w-4 h-4" />
              </div>
              <h2 className="font-black text-slate-900 text-sm">Où allez-vous ?</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Link
                to="/client/vols"
                className="p-4 border border-slate-200 rounded-xl hover:border-brand/40 hover:bg-brand-light/40 transition-all group"
              >
                <Plane className="w-5 h-5 text-brand mb-2" />
                <p className="text-xs font-black text-slate-900">Vols</p>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Comparer les départs</p>
              </Link>
              <Link
                to="/client/sejours"
                className="p-4 border border-slate-200 rounded-xl hover:border-brand/40 hover:bg-brand-light/40 transition-all group"
              >
                <BedDouble className="w-5 h-5 text-emerald-600 mb-2" />
                <p className="text-xs font-black text-slate-900">Séjours</p>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Hôtels d'exception</p>
              </Link>
              <Link
                to="/client/voyages"
                className="p-4 border border-slate-200 rounded-xl hover:border-brand/40 hover:bg-brand-light/40 transition-all group"
              >
                <CalendarCheck className="w-5 h-5 text-amber-600 mb-2" />
                <p className="text-xs font-black text-slate-900">Mes voyages</p>
                <p className="text-[11px] font-semibold text-slate-400 mt-0.5">Suivre mes dossiers</p>
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden">
            <div className="p-5 flex items-center justify-between border-b border-slate-50">
              <h2 className="font-black text-slate-900 text-sm">Historique des réservations</h2>
              <Link to="/client/voyages" className="text-xs font-bold text-brand hover:underline">
                Tout voir
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/70 text-[11px] font-black text-slate-400 uppercase tracking-wider">
                    <th className="py-3 px-5">Type</th>
                    <th className="py-3 px-5">Détail</th>
                    <th className="py-3 px-5">Date</th>
                    <th className="py-3 px-5 text-right">Montant</th>
                    <th className="py-3 px-5 text-right">Statut</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-semibold text-slate-700 divide-y divide-slate-50">
                  {list.slice(0, 5).map((row) => {
                    const status = RESERVATION_STATUS[row.status] || RESERVATION_STATUS.pending
                    return (
                      <tr key={row._id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-3.5 px-5">
                          <span className="inline-flex items-center gap-2 font-bold text-slate-800">
                            {row.sejour ? (
                              <BedDouble className="w-4 h-4 text-emerald-600" />
                            ) : (
                              <Plane className="w-4 h-4 text-brand" />
                            )}
                            {row.sejour ? 'Séjour' : 'Vol'}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-slate-900 font-bold">
                          {row.sejour?.title ||
                            `${row.vol?.departureCity || ''} — ${row.vol?.destination || ''}`}
                        </td>
                        <td className="py-3.5 px-5 text-slate-500">{formatShortDate(row.createdAt)}</td>
                        <td className="py-3.5 px-5 text-right font-black text-slate-900">
                          {formatCurrency(row.total)}
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <Badge variant={status.variant}>{status.label}</Badge>
                        </td>
                      </tr>
                    )
                  })}
                  {list.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-12 text-center text-slate-400 font-bold text-xs">
                        Aucune réservation pour le moment.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {nextTrip ? (
            <div className="bg-white rounded-2xl border border-slate-200/70 shadow-sm overflow-hidden">
              <div
                className="relative h-40 bg-cover bg-center"
                style={{
                  backgroundImage: `url(${nextTrip.sejour?.image || 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&q=80'})`,
                }}
              >
                <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <Badge variant={RESERVATION_STATUS[nextTrip.status]?.variant || 'info'}>
                    {RESERVATION_STATUS[nextTrip.status]?.label || nextTrip.status}
                  </Badge>
                  <h3 className="text-white font-black text-base mt-2 leading-tight">
                    {nextTrip.sejour?.title || `Vol vers ${nextTrip.vol?.destination}`}
                  </h3>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Référence
                    </p>
                    <p className="text-sm font-black text-slate-900 font-mono">
                      {referenceOf(nextTrip)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Montant
                    </p>
                    <p className="text-sm font-black text-brand">{formatCurrency(nextTrip.total)}</p>
                  </div>
                </div>
                <Link to={`/client/voyages/${nextTrip._id}`} className="block mt-4">
                  <Button variant="dark" className="w-full" icon={ArrowRight}>
                    Voir le détail
                  </Button>
                </Link>
              </div>
            </div>
          ) : (
            <EmptyState
              icon={Plane}
              title="Prêt pour l'aventure ?"
              description="Réservez votre premier voyage et retrouvez-le ici."
              action={
                <Link to="/client/vols">
                  <Button variant="brand" size="sm" icon={Plane}>Réserver</Button>
                </Link>
              }
            />
          )}

          <div className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-sm">
            <h3 className="text-[11px] font-black tracking-wider text-slate-400 uppercase mb-4">
              Actions rapides
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/client/parametres"
                className="p-4 border border-slate-100 rounded-xl hover:border-brand/30 hover:bg-brand-light/40 transition-all flex flex-col items-center text-center gap-2"
              >
                <CreditCard className="w-5 h-5 text-brand" />
                <span className="text-[10px] font-black text-slate-700">MON COMPTE</span>
              </Link>
              <a
                href="mailto:support@smartfly.com"
                className="p-4 border border-slate-100 rounded-xl hover:border-brand/30 hover:bg-brand-light/40 transition-all flex flex-col items-center text-center gap-2"
              >
                <Headset className="w-5 h-5 text-brand" />
                <span className="text-[10px] font-black text-slate-700">AIDE & SUPPORT</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
