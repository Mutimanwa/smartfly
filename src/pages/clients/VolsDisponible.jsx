import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Plane,
  PlaneTakeoff,
  PlaneLanding,
  Clock,
  Search,
  ArrowRight,
  Tag,
  RotateCcw,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import PageHeader from '../../components/shared/PageHeader'
import EmptyState from '../../components/shared/EmptyState'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { formatCurrency, formatDate, formatTime, formatDuration, VOL_STATUS } from '../../lib/format'

export default function VolsDisponibles() {
  const navigate = useNavigate()
  const { data: vols, loading, error, reload } = useFetch('/vols')
  const [query, setQuery] = useState('')
  const [maxPrice, setMaxPrice] = useState(1500)
  const [sort, setSort] = useState('price')

  const filtered = useMemo(() => {
    const list = (vols || []).filter((vol) => {
      const haystack = `${vol.destination} ${vol.departureCity} ${vol.flightNumber} ${vol.airline}`
      const matchDestination = !query || haystack.toLowerCase().includes(query.toLowerCase())
      const matchPrice = (vol.price || 0) <= maxPrice
      return matchDestination && matchPrice
    })

    return list.sort((a, b) => {
      if (sort === 'price') return (a.price || 0) - (b.price || 0)
      return new Date(a.departureAt) - new Date(b.departureAt)
    })
  }, [vols, query, maxPrice, sort])

  if (loading) return <LoadingState label="Recherche des meilleurs vols..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Vols disponibles"
        breadcrumb={['Espace voyageur', 'Vols']}
        subtitle="Comparez les départs, choisissez votre vol et réservez en quelques clics."
      />

      <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Rechercher une destination, une ville ou un vol…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-brand focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
          <label htmlFor="budget" className="text-xs font-bold text-slate-500 whitespace-nowrap">
            Budget max
          </label>
          <input
            id="budget"
            type="range"
            min="100"
            max="2000"
            step="50"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
            className="flex-1 accent-brand"
          />
          <span className="text-xs font-black text-slate-800 w-16 text-right">
            {formatCurrency(maxPrice)}
          </span>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5">
          <label htmlFor="sort" className="text-xs font-bold text-slate-500 whitespace-nowrap">
            Trier par
          </label>
          <select
            id="sort"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="flex-1 bg-transparent text-xs font-black text-brand outline-none cursor-pointer"
          >
            <option value="price">Le moins cher</option>
            <option value="departure">Départ le plus proche</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 px-1">
        <p className="text-xs font-bold text-slate-400">
          <span className="text-brand font-black">{filtered.length}</span>{' '}
          {filtered.length > 1 ? 'vols disponibles' : 'vol disponible'}
          {query || maxPrice < 1500 ? ' avec vos filtres' : ''}
        </p>
        {(query || maxPrice < 1500) && (
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setMaxPrice(1500)
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-brand transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser les filtres
          </button>
        )}
      </div>

      <div className="space-y-4">
        {filtered.map((vol) => {
          const status = VOL_STATUS[vol.status] || VOL_STATUS.scheduled
          return (
            <div
              key={vol._id}
              className="bg-white border border-slate-200/70 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all flex flex-col lg:flex-row lg:items-center gap-6"
            >
              <div className="flex items-center gap-4 min-w-[180px]">
                <div className="w-12 h-12 bg-brand-light rounded-xl flex items-center justify-center text-brand">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] font-black text-slate-400 tracking-wider uppercase">
                    {vol.flightNumber}
                  </p>
                  <p className="text-sm font-black text-slate-900">{vol.airline}</p>
                  <div className="mt-1">
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </div>
                </div>
              </div>

              <div className="flex-1 flex items-center justify-between gap-4 max-w-xl">
                <div>
                  <p className="text-xl font-black text-slate-900">{formatTime(vol.departureAt)}</p>
                  <p className="text-[11px] font-bold text-slate-400 uppercase">{vol.departureCity}</p>
                </div>

                <div className="flex-1 flex flex-col items-center px-2">
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400">
                    <Clock className="w-3 h-3" /> {formatDuration(vol.departureAt, vol.arrivalAt)}
                  </span>
                  <div className="w-full h-px bg-slate-200 relative flex items-center justify-center my-1.5">
                    <PlaneTakeoff className="w-3.5 h-3.5 text-brand bg-white absolute -left-1" />
                    <PlaneLanding className="w-3.5 h-3.5 text-brand bg-white absolute -right-1" />
                  </div>
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider">
                    {formatDate(vol.departureAt)}
                  </span>
                </div>

                <div className="text-right">
                  <p className="text-xl font-black text-slate-900">{formatTime(vol.arrivalAt)}</p>
                  <p className="text-[11px] font-bold text-slate-400 uppercase">{vol.destination}</p>
                </div>
              </div>

              <div className="lg:border-l lg:border-slate-100 lg:pl-6 flex lg:flex-col items-center lg:items-end justify-between gap-3 min-w-[170px]">
                <div className="text-right">
                  <p className="text-2xl font-black text-brand tracking-tight">
                    {formatCurrency(vol.price)}
                  </p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">par passager</p>
                </div>
                <Button
                  variant="dark"
                  size="sm"
                  icon={ArrowRight}
                  className="flex-row-reverse"
                  onClick={() => navigate(`/client/reservation?vol=${vol._id}`)}
                >
                  Réserver
                </Button>
              </div>
            </div>
          )
        })}

        {filtered.length === 0 && (
          <EmptyState
            icon={Tag}
            title="Aucun vol ne correspond"
            description="Élargissez votre budget ou modifiez votre destination pour découvrir plus de vols."
          />
        )}
      </div>
    </div>
  )
}
