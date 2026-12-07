import { useNavigate } from 'react-router-dom'
import { BedDouble, MapPin, ArrowRight, Search, Tag } from 'lucide-react'
import { useState } from 'react'
import Button from '../../components/ui/Button'
import PageHeader from '../../components/shared/PageHeader'
import EmptyState from '../../components/shared/EmptyState'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { formatCurrency } from '../../lib/format'

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'

export default function SejoursClient() {
  const navigate = useNavigate()
  const { data: sejours, loading, error, reload } = useFetch('/sejours')
  const [query, setQuery] = useState('')

  if (loading) return <LoadingState label="Exploration des destinations de rêve..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const list = (sejours || []).filter((sejour) =>
    `${sejour.title} ${sejour.location}`.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Séjours d'exception"
        breadcrumb={['Espace voyageur', 'Séjours']}
        subtitle="Des établissements vérifiés pour des souvenirs inoubliables."
        actions={
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              placeholder="Ville ou établissement"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:border-brand focus:outline-none"
            />
          </div>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((sejour) => (
          <div
            key={sejour._id}
            className="bg-white border border-slate-200/70 rounded-2xl overflow-hidden shadow-sm flex flex-col hover:shadow-lg hover:-translate-y-0.5 transition-all"
          >
            <div className="h-48 relative bg-slate-100 overflow-hidden">
              <img
                src={sejour.image || FALLBACK_IMAGE}
                alt={sejour.title}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 bg-white/95 text-slate-900 text-[10px] font-black px-2.5 py-1 rounded-lg uppercase tracking-wider flex items-center gap-1">
                <BedDouble className="w-3 h-3 text-emerald-600" /> Disponible
              </span>
            </div>

            <div className="p-5 flex-1 flex flex-col">
              <h3 className="text-base font-black text-slate-900 leading-tight">{sejour.title}</h3>
              <p className="flex items-center gap-1 text-[11px] font-bold text-slate-400 mt-1">
                <MapPin className="w-3 h-3" /> {sejour.location}
              </p>
              {sejour.description && (
                <p className="text-xs font-semibold text-slate-500 mt-3 line-clamp-2 leading-relaxed">
                  {sejour.description}
                </p>
              )}

              <div className="mt-auto pt-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                    À partir de
                  </p>
                  <p className="text-xl font-black text-brand">{formatCurrency(sejour.price)}</p>
                </div>
                <Button
                  variant="dark"
                  size="sm"
                  icon={ArrowRight}
                  className="flex-row-reverse"
                  onClick={() => navigate(`/client/reservation?sejour=${sejour._id}`)}
                >
                  Réserver
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <EmptyState
          icon={Tag}
          title="Aucun séjour disponible"
          description="Nos nouvelles destinations arrivent bientôt. Réessayez ultérieurement."
        />
      )}
    </div>
  )
}
