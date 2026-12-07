import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BedDouble,
  Plus,
  Pencil,
  Trash2,
  Search,
  MapPin,
  ToggleLeft,
  ToggleRight,
  CircleCheck,
  CircleX,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import EmptyState from '../../components/shared/EmptyState'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { api } from '../../services/api'
import { formatCurrency } from '../../lib/format'

export default function AdminSejours() {
  const navigate = useNavigate()
  const { data, loading, error, reload, setData } = useFetch('/sejours/admin')
  const [query, setQuery] = useState('')
  const [busyId, setBusyId] = useState(null)

  const sejours = useMemo(() => data || [], [data])

  const kpis = useMemo(() => {
    const available = sejours.filter((s) => s.available)
    const priced = sejours.filter((s) => typeof s.price === 'number')
    const average =
      priced.length > 0
        ? Math.round(priced.reduce((sum, s) => sum + s.price, 0) / priced.length)
        : 0
    return [
      {
        title: 'Établissements',
        value: sejours.length,
        icon: BedDouble,
        iconBg: 'bg-brand-light text-brand',
        description: 'Au catalogue',
      },
      {
        title: 'Disponibles',
        value: available.length,
        icon: CircleCheck,
        iconBg: 'bg-emerald-50 text-emerald-600',
        description: `${sejours.length > 0 ? Math.round((available.length / sejours.length) * 100) : 0}% du catalogue`,
      },
      {
        title: 'Prix moyen',
        value: formatCurrency(average),
        icon: MapPin,
        iconBg: 'bg-amber-50 text-amber-600',
        description: 'Par personne',
      },
      {
        title: 'Indisponibles',
        value: sejours.length - available.length,
        icon: CircleX,
        iconBg: 'bg-rose-50 text-rose-600',
        description: 'À réviser',
      },
    ]
  }, [sejours])

  const filtered = sejours.filter((sejour) =>
    `${sejour.title} ${sejour.location}`.toLowerCase().includes(query.toLowerCase())
  )

  const toggleAvailability = async (sejour) => {
    setBusyId(sejour._id)
    try {
      const updated = await api.patch(`/sejours/${sejour._id}/availability`, {
        available: !sejour.available,
      })
      setData((prev) => (prev || []).map((s) => (s._id === sejour._id ? updated : s)))
    } catch (err) {
      window.alert(err?.message || 'Impossible de modifier la disponibilité.')
    } finally {
      setBusyId(null)
    }
  }

  const handleDelete = async (sejour) => {
    if (!window.confirm(`Supprimer « ${sejour.title} » ?`)) return
    setBusyId(sejour._id)
    try {
      await api.delete(`/sejours/${sejour._id}`)
      setData((prev) => (prev || []).filter((s) => s._id !== sejour._id))
    } catch (err) {
      window.alert(err?.message || 'Impossible de supprimer ce séjour.')
    } finally {
      setBusyId(null)
    }
  }

  if (loading) return <LoadingState label="Chargement des séjours..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Gestion des séjours"
        breadcrumb={['Administration', 'Séjours']}
        subtitle="Gérez le catalogue d'établissements et leurs disponibilités."
        actions={
          <Button variant="brand" icon={Plus} onClick={() => navigate('/admin/sejours/ajouter')}>
            Ajouter un établissement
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
            placeholder="Rechercher un établissement, une ville..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-brand focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.map((sejour) => (
          <div
            key={sejour._id}
            className="bg-white border border-slate-200/70 rounded-2xl shadow-sm overflow-hidden flex flex-col"
          >
            <div className="relative h-40 bg-slate-100 overflow-hidden">
              <img
                src={
                  sejour.image ||
                  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'
                }
                alt={sejour.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3">
                <Badge variant={sejour.available ? 'success' : 'danger'}>
                  {sejour.available ? 'Disponible' : 'Indisponible'}
                </Badge>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-sm font-black text-slate-900 leading-tight">{sejour.title}</h3>
              <p className="flex items-center gap-1 text-[11px] font-bold text-slate-400 mt-1">
                <MapPin className="w-3 h-3" /> {sejour.location || '—'}
              </p>

              <div className="mt-auto pt-4 flex items-end justify-between">
                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-wider">
                    Prix / personne
                  </p>
                  <p className="text-base font-black text-brand">{formatCurrency(sejour.price)}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-4">
                <button
                  type="button"
                  disabled={busyId === sejour._id}
                  onClick={() => toggleAvailability(sejour)}
                  title={sejour.available ? 'Rendre indisponible' : 'Rendre disponible'}
                  className="py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center cursor-pointer disabled:opacity-50"
                >
                  {sejour.available ? (
                    <ToggleRight className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <ToggleLeft className="w-4 h-4 text-slate-400" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigate(`/admin/sejours/${sejour._id}/modifier`)}
                  className="py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors flex items-center justify-center cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  disabled={busyId === sejour._id}
                  onClick={() => handleDelete(sejour)}
                  className="py-2 rounded-xl border border-slate-200 text-slate-500 hover:text-status-danger hover:border-status-danger/30 transition-colors flex items-center justify-center cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <EmptyState
          icon={BedDouble}
          title="Aucun établissement"
          description="Ajoutez votre premier établissement pour enrichir le catalogue."
          action={
            <Button variant="brand" icon={Plus} onClick={() => navigate('/admin/sejours/ajouter')}>
              Ajouter un établissement
            </Button>
          }
        />
      )}
    </div>
  )
}
