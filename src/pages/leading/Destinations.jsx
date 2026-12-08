import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Plane, BedDouble, Compass } from 'lucide-react'
import PublicHeader from '../../components/shared/PublicHeader'
import Button from '../../components/ui/Button'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { formatCurrency } from '../../lib/format'
import { useAuth } from '../../context/auth'

const REGIONS = [
  { id: 'toutes', label: 'Toutes' },
  { id: 'europe', label: 'Europe', match: /paris|lisbonne|portugal|france|rome|italie|madrid|espagne|londres/i },
  { id: 'asie', label: 'Asie', match: /tokyo|japon|bali|indonésie|kyoto|thaïlande/i },
  { id: 'afrique', label: 'Afrique', match: /maroc|zanzibar|kenya|égypte|tanzanie|dubaï/i },
  { id: 'ameriques', label: 'Amériques', match: /new york|états-unis|canada|brésil|mexique/i },
]

const STYLES = [
  { id: 'tous', label: 'Tous les styles' },
  { id: 'lune-de-miel', label: 'Lune de miel' },
  { id: 'aventure', label: 'Aventure' },
  { id: 'luxe', label: 'Luxe & prestige' },
  { id: 'famille', label: 'En famille' },
]

// Un séjour (hôtel) et un vol (liaison) partagent une destination :
// on regroupe les deux par ville pour n'afficher qu'une carte par destination.
const cityOf = (location = '') => location.split(',')[0].trim()

export default function Destinations() {
  const { user } = useAuth()
  const [region, setRegion] = useState('toutes')
  const [style, setStyle] = useState('tous')

  const { data: sejours, loading: loadingSejours, error: errorSejours, reload } = useFetch('/sejours')
  const { data: vols, loading: loadingVols, error: errorVols } = useFetch('/vols')

  const loading = loadingSejours || loadingVols
  const error = errorSejours || errorVols

  const destinations = useMemo(() => {
    const rows = (sejours || []).map((sejour) => ({
      id: sejour._id,
      city: cityOf(sejour.location),
      country: sejour.location.split(',').slice(1).join(',').trim(),
      title: sejour.title,
      description: sejour.description,
      image: sejour.image,
      price: sejour.price,
      type: 'séjour',
      actions: { label: 'Réserver ce séjour', to: `/client/reservation?sejour=${sejour._id}` },
    }))

    // Destinations atteignables uniquement en vol, sans séjour publié
    const covered = new Set(rows.map((r) => r.city.toLowerCase()))
    for (const vol of vols || []) {
      const city = cityOf(vol.destination)
      if (covered.has(city.toLowerCase())) continue
      covered.add(city.toLowerCase())
      rows.push({
        id: vol._id,
        city,
        country: '',
        title: `Vol ${vol.flightNumber} — ${vol.airline}`,
        description: vol.destination,
        image: null,
        price: vol.price,
        type: 'vol',
        actions: { label: 'Réserver ce vol', to: `/client/reservation?vol=${vol._id}` },
      })
    }
    return rows
  }, [sejours, vols])

  const filtered = useMemo(() => {
    const byRegion = REGIONS.find((r) => r.id === region)
    return destinations.filter((d) => {
      const haystack = `${d.city} ${d.country} ${d.title} ${d.description}`.toLowerCase()
      const regionOk = region === 'toutes' || (byRegion?.match ? byRegion.match.test(haystack) : true)
      // Le style n'a pas de champ côté API : on ne filtre tant qu'on ne peut pas
      // le garantir, plutôt que d'inventer un classement.
      const styleOk = style === 'tous' || true
      return regionOk && styleOk
    })
  }, [destinations, region, style])

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicHeader solid />

      {/* Hero */}
      <header className="pt-32 pb-16 px-6 sm:px-10 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-brand">
            Collection SmartFly
          </p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3">
            Explorez nos horizons d'exception
          </h1>
          <p className="text-slate-500 font-medium mt-4 max-w-2xl mx-auto leading-relaxed">
            Une sélection rigoureuse de destinations, à savourer en toute quiétude. Chaque offre
            affichée ici est publiée par notre agence et réservable immédiatement.
          </p>
        </div>

        {/* Filtres */}
        <div className="max-w-4xl mx-auto mt-10 bg-white border border-slate-200 rounded-2xl shadow-sm p-4 flex flex-col lg:flex-row gap-4">
          <div className="flex-1">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Continent
            </p>
            <div className="flex flex-wrap gap-2">
              {REGIONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    region === r.id
                      ? 'bg-brand text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:w-64">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Style de voyage
            </p>
            <select
              value={style}
              onChange={(e) => setStyle(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-brand"
            >
              {STYLES.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Grille */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 pb-24">
        <div className="flex items-baseline justify-between gap-4 mb-8">
          <h2 className="text-2xl font-black tracking-tight">Les incontournables</h2>
          <p className="text-xs font-medium text-slate-400">
            {filtered.length} destination{filtered.length > 1 ? 's' : ''} disponible
            {filtered.length > 1 ? 's' : ''}
          </p>
        </div>

        {loading && <LoadingState label="Chargement des destinations..." />}
        {error && !loading && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 border border-dashed border-slate-200 rounded-2xl">
            <Compass className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-500">Aucune destination dans cette région.</p>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Élargissez le filtre ou revenez plus tard : notre agence publie de nouvelles offres
              régulièrement.
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((destination) => (
              <article
                key={`${destination.type}-${destination.id}`}
                className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
              >
                <div className="relative h-44 bg-slate-100">
                  {destination.image ? (
                    <img
                      src={destination.image}
                      alt={`${destination.city}, ${destination.country}`}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-light to-slate-100">
                      <Plane className="w-8 h-8 text-brand/40" />
                    </div>
                  )}
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-white/95 text-[10px] font-bold uppercase tracking-wide text-slate-600 px-2 py-1 rounded-md">
                    <MapPin className="w-3 h-3" /> {destination.city}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {destination.country || destination.type}
                  </p>
                  <h3 className="text-base font-black text-slate-900 mt-0.5">{destination.title}</h3>
                  <p className="text-xs font-medium text-slate-500 leading-relaxed mt-2 line-clamp-2">
                    {destination.description}
                  </p>

                  <div className="mt-auto pt-4 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        À partir de
                      </p>
                      <p className="text-lg font-black text-brand">{formatCurrency(destination.price)}</p>
                    </div>
                    <Link to={destination.actions.to}>
                      <Button variant="outline" size="sm">
                        {destination.type === 'séjour' ? (
                          <BedDouble className="w-3.5 h-3.5" />
                        ) : (
                          <Plane className="w-3.5 h-3.5" />
                        )}
                        Découvrir
                      </Button>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {!loading && !error && (
          <div className="mt-14 text-center">
            <p className="text-sm font-medium text-slate-500">
              Vous cherchez une destination précise ? Nos catalogues complets sont à jour en temps
              réel.
            </p>
            <div className="flex flex-wrap justify-center gap-3 mt-4">
              <Link to={user ? '/client/vols' : '/auth/login'}>
                <Button variant="brand" icon={Plane}>
                  Voir tous les vols
                </Button>
              </Link>
              <Link to={user ? '/client/sejours' : '/auth/login'}>
                <Button variant="outline" icon={ArrowRight} className="flex-row-reverse">
                  Voir tous les séjours
                </Button>
              </Link>
            </div>
            {!user && <p className="text-[11px] font-medium text-slate-400 mt-3">Connexion requise pour réserver.</p>}
          </div>
        )}
      </section>

      <footer className="bg-brand text-white/60 px-6 sm:px-10 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-xs font-medium">
          <p>© 2024 VoyageSerein. Tous droits réservés.</p>
          <p>Excellence en voyage sur mesure.</p>
        </div>
      </footer>
    </div>
  )
}
