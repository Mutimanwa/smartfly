import { Link } from 'react-router-dom'
import {
  Wallet,
  ClipboardList,
  Users,
  BedDouble,
  Plane,
  ArrowRight,
  CalendarCheck,
  TrendingUp,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import {
  formatCurrency,
  formatShortDate,
  formatTime,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'

const KPI_ICONS = {
  Wallet,
  ClipboardList,
  Users,
  BedDouble,
}

export default function AdminDashboard() {
  const { data: stats, loading, error, reload } = useFetch('/stats/admin')

  if (loading) return <LoadingState label="Chargement du tableau de bord..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const kpis = stats?.kpis || []
  const monthly = stats?.monthlyRevenue || { labels: [], vols: [], sejours: [] }
  const latestReservations = stats?.latestReservations || []
  const upcomingFlights = stats?.upcomingFlights || []

  const maxMonthly = Math.max(
    1,
    ...monthly.labels.map((_, index) => (monthly.vols[index] || 0) + (monthly.sejours[index] || 0))
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Vue d'ensemble"
        subtitle="Pilotez l'activité globale et les réservations de SmartFly."
        actions={
          <>
            <Link to="/admin/vols/ajouter">
              <Button variant="brand" icon={Plane}>Ajouter un vol</Button>
            </Link>
            <Link to="/admin/reservations">
              <Button variant="outline" icon={CalendarCheck}>Réservations</Button>
            </Link>
          </>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi, index) => {
          const Icon = KPI_ICONS[kpi.iconKey] || Wallet
          return (
            <StatCard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              trend={kpi.trend}
              trendDirection={kpi.trendDirection}
              icon={Icon}
              iconBg={kpi.iconBg}
              variant={index === 0 ? 'brand' : 'default'}
            />
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white border border-slate-200/70 rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-black text-slate-900">Revenus mensuels</h2>
              <p className="text-[11px] font-semibold text-slate-400">
                Vols et séjours sur les 6 derniers mois
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] font-bold text-slate-600">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-brand" /> Vols
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> Séjours
              </span>
            </div>
          </div>

          <div className="h-56 flex items-end justify-between gap-2 border-b border-slate-100 pb-2">
            {monthly.labels.map((label, index) => {
              const volsHeight = ((monthly.vols[index] || 0) / maxMonthly) * 100
              const sejoursHeight = ((monthly.sejours[index] || 0) / maxMonthly) * 100
              return (
                <div key={label} className="flex flex-col items-center flex-1 group">
                  <div className="flex items-end justify-center gap-1 w-full h-48">
                    <div
                      className="w-4 md:w-6 bg-brand rounded-t-sm transition-all duration-300 group-hover:opacity-80"
                      style={{ height: `${Math.max(volsHeight, 2)}%` }}
                      title={formatCurrency(monthly.vols[index])}
                    />
                    <div
                      className="w-4 md:w-6 bg-emerald-400 rounded-t-sm transition-all duration-300 group-hover:opacity-80"
                      style={{ height: `${Math.max(sejoursHeight, 2)}%` }}
                      title={formatCurrency(monthly.sejours[index])}
                    />
                  </div>
                  <span className="text-[10px] mt-2 font-bold text-slate-500">{label}</span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-black text-slate-900">Prochains départs</h2>
            <Link to="/admin/vols" className="text-[11px] font-bold text-brand hover:underline">
              Voir tout
            </Link>
          </div>

          <div className="space-y-3">
            {upcomingFlights.map((flight) => (
              <div
                key={flight._id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 text-brand flex items-center justify-center">
                    <Plane className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-black text-slate-900">{flight.flightNumber}</p>
                    <p className="text-[10px] font-semibold text-slate-400">
                      {flight.departureCity} → {flight.destination}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-black text-slate-900">{formatTime(flight.departureAt)}</p>
                  <p className="text-[9px] font-bold text-slate-400 uppercase">
                    {formatShortDate(flight.departureAt)}
                  </p>
                </div>
              </div>
            ))}
            {upcomingFlights.length === 0 && (
              <p className="text-xs font-bold text-slate-400 text-center py-6">
                Aucun départ programmé.
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-5 flex items-center justify-between border-b border-slate-50">
          <h2 className="text-base font-black text-slate-900">Dernières réservations</h2>
          <Link
            to="/admin/reservations"
            className="text-xs font-bold text-brand inline-flex items-center gap-1 hover:underline"
          >
            Gérer <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/70 text-[10px] font-black text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-5">Référence</th>
                <th className="py-3 px-5">Client</th>
                <th className="py-3 px-5">Prestation</th>
                <th className="py-3 px-5">Date</th>
                <th className="py-3 px-5 text-right">Montant</th>
                <th className="py-3 px-5 text-right">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 text-xs font-semibold text-slate-700">
              {latestReservations.map((reservation) => {
                const status = RESERVATION_STATUS[reservation.status] || RESERVATION_STATUS.pending
                return (
                  <tr key={reservation._id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-3.5 px-5 font-mono font-black text-brand">
                      {referenceOf(reservation)}
                    </td>
                    <td className="py-3.5 px-5 text-slate-900 font-bold">{reservation.client}</td>
                    <td className="py-3.5 px-5">
                      <span className="inline-flex items-center gap-1.5">
                        {reservation.type === 'sejour' ? (
                          <BedDouble className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <Plane className="w-3.5 h-3.5 text-brand" />
                        )}
                        {reservation.destination}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-slate-500">
                      {formatShortDate(reservation.createdAt)}
                    </td>
                    <td className="py-3.5 px-5 text-right font-black text-slate-900">
                      {formatCurrency(reservation.amount)}
                    </td>
                    <td className="py-3.5 px-5 text-right">
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </td>
                  </tr>
                )
              })}
              {latestReservations.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-12 text-center text-slate-400 font-bold text-xs">
                    Aucune réservation enregistrée.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/admin/finances"
          className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
        >
          <span className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs font-black text-slate-900">Suivi financier</p>
            <p className="text-[11px] font-semibold text-slate-400">Transactions et revenus</p>
          </div>
        </Link>
        <Link
          to="/admin/clients"
          className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
        >
          <span className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <Users className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs font-black text-slate-900">Base clients</p>
            <p className="text-[11px] font-semibold text-slate-400">Comptes et rôles</p>
          </div>
        </Link>
        <Link
          to="/admin/sejours"
          className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex items-center gap-4"
        >
          <span className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center">
            <BedDouble className="w-5 h-5" />
          </span>
          <div>
            <p className="text-xs font-black text-slate-900">Catalogue séjours</p>
            <p className="text-[11px] font-semibold text-slate-400">Disponibilités et tarifs</p>
          </div>
        </Link>
      </div>
    </div>
  )
}
