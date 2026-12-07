import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plane,
  Plus,
  Pencil,
  Trash2,
  Search,
  MapPin,
  Clock,
  CalendarDays,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import Table from '../../components/shared/Table'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { api } from '../../services/api'
import {
  formatCurrency,
  formatDate,
  formatTime,
  formatRelativeDays,
  VOL_STATUS,
} from '../../lib/format'

export default function AdminVols() {
  const navigate = useNavigate()
  const { data, loading, error, reload, setData } = useFetch('/vols')
  const [query, setQuery] = useState('')
  const [deleting, setDeleting] = useState(null)

  const vols = useMemo(() => data || [], [data])

  const kpis = useMemo(() => {
    const now = new Date()
    const upcoming = vols.filter((v) => new Date(v.departureAt) >= now)
    const delayed = vols.filter((v) => v.status === 'delayed')
    const average =
      vols.length > 0
        ? Math.round(vols.reduce((sum, v) => sum + (v.price || 0), 0) / vols.length)
        : 0
    return [
      {
        title: 'Vols au catalogue',
        value: vols.length,
        icon: Plane,
        iconBg: 'bg-brand-light text-brand',
        description: `${upcoming.length} à venir`,
      },
      {
        title: 'Vols retardés',
        value: delayed.length,
        icon: Clock,
        iconBg: 'bg-amber-50 text-amber-600',
        description: delayed.length > 0 ? 'À surveiller' : 'Tout est à l’heure',
      },
      {
        title: 'Prix moyen',
        value: formatCurrency(average),
        icon: MapPin,
        iconBg: 'bg-emerald-50 text-emerald-600',
        description: 'Billet standard',
      },
      {
        title: 'Prochain départ',
        value: upcoming.length > 0 ? formatRelativeDays(
          [...upcoming].sort((a, b) => new Date(a.departureAt) - new Date(b.departureAt))[0].departureAt
        ) : '—',
        icon: CalendarDays,
        iconBg: 'bg-slate-100 text-slate-600',
        description: upcoming.length > 0 ? upcoming[0].flightNumber : 'Aucun vol',
      },
    ]
  }, [vols])

  const filtered = vols.filter((vol) =>
    `${vol.flightNumber} ${vol.airline} ${vol.departureCity} ${vol.destination}`
      .toLowerCase()
      .includes(query.toLowerCase())
  )

  const handleDelete = async (vol) => {
    if (!window.confirm(`Supprimer le vol ${vol.flightNumber} ?`)) return
    setDeleting(vol._id)
    try {
      await api.delete(`/vols/${vol._id}`)
      setData((prev) => (prev || []).filter((item) => item._id !== vol._id))
    } catch (err) {
      window.alert(err?.message || 'Impossible de supprimer ce vol.')
    } finally {
      setDeleting(null)
    }
  }

  if (loading) return <LoadingState label="Chargement des vols..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Gestion des vols"
        breadcrumb={['Administration', 'Vols']}
        subtitle="Créez, modifiez et supprimez les vols du catalogue."
        actions={
          <Button variant="brand" icon={Plus} onClick={() => navigate('/admin/vols/ajouter')}>
            Ajouter un vol
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <StatCard
            key={kpi.title}
            title={kpi.title}
            value={kpi.value}
            icon={kpi.icon}
            iconBg={kpi.iconBg}
            description={kpi.description}
          />
        ))}
      </div>

      <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-sm">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Rechercher un vol, une ville..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-brand focus:outline-none"
          />
        </div>
      </div>

      <Table
        headers={['Vol', 'Trajet', 'Départ', 'Prix', 'Statut', 'Actions']}
        empty={filtered.length === 0}
        emptyLabel="Aucun vol ne correspond à votre recherche"
      >
        {filtered.map((vol) => {
          const status = VOL_STATUS[vol.status] || VOL_STATUS.scheduled
          return (
            <tr key={vol._id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center">
                    <Plane className="w-4 h-4" />
                  </span>
                  <div>
                    <p className="text-xs font-black text-slate-900">{vol.flightNumber}</p>
                    <p className="text-[10px] font-semibold text-slate-400">{vol.airline}</p>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <p className="text-xs font-bold text-slate-700">
                  {vol.departureCity} — {vol.destination}
                </p>
                <p className="text-[10px] font-semibold text-slate-400">
                  {formatTime(vol.departureAt)} → {formatTime(vol.arrivalAt)}
                </p>
              </td>
              <td className="px-6 py-4">
                <p className="text-xs font-bold text-slate-700">{formatDate(vol.departureAt)}</p>
                <p className="text-[10px] font-semibold text-slate-400">
                  {formatRelativeDays(vol.departureAt)}
                </p>
              </td>
              <td className="px-6 py-4 font-black text-slate-900">{formatCurrency(vol.price)}</td>
              <td className="px-6 py-4">
                <Badge variant={status.variant}>{status.label}</Badge>
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/admin/vols/${vol._id}/modifier`)}
                    title="Modifier"
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-brand hover:border-brand/30 transition-colors cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(vol)}
                    disabled={deleting === vol._id}
                    title="Supprimer"
                    className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-status-danger hover:border-status-danger/30 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </td>
            </tr>
          )
        })}
      </Table>
    </div>
  )
}
