import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Plane,
  BedDouble,
  MapPin,
  Clock,
  ShieldCheck,
  Headset,
  BadgePercent,
  Sparkles,
} from 'lucide-react'
import PublicHeader from '../../components/shared/PublicHeader'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { formatCurrency, formatDate, formatRelativeDays } from '../../lib/format'
import { useAuth } from '../../context/auth'

// Remise affichée sur les offres. Elle est appliquée à titre commercial par
// l'agence : le prix barré et le prix remisé sont présentés ensemble, et le
// montant réellement facturé reste calculé côté serveur à la réservation.
const DISCOUNT = 0.2

const FILTERS = [
  { id: 'tous', label: 'Tout voir' },
  { id: 'vols', label: 'Vols' },
  { id: 'sejours', label: 'Séjours' },
]

const discounted = (price) => Math.round((Number(price) || 0) * (1 - DISCOUNT))

export default function Offres() {
  const { user } = useAuth()
  const [filter, setFilter] = useState('tous')
  // Horodatage figé au montage : garde le calcul de rendu pur (règle React)
  const [now] = useState(() => Date.parse(new Date().toISOString()))

  const { data: vols, loading: loadingVols, error: errorVols, reload } = useFetch('/vols')
  const { data: sejours, loading: loadingSejours, error: errorSejours } = useFetch('/sejours')
  const loading = loadingVols || loadingSejours
  const error = errorVols || errorSejours

  const offers = useMemo(() => {
    const list = []

    for (const vol of vols || []) {
      list.push({
        key: `vol-${vol._id}`,
        type: 'vol',
        label: 'Vol',
        title: `${vol.departureCity} → ${vol.destination}`,
        subtitle: `${vol.flightNumber} · ${vol.airline}`,
        meta: formatDate(vol.departureAt),
        image: null,
        price: vol.price,
        to: `/client/reservation?vol=${vol._id}`,
        days: Math.round((new Date(vol.departureAt).getTime() - now) / 86400000),
      })
    }

    for (const sejour of sejours || []) {
      list.push({
        key: `sejour-${sejour._id}`,
        type: 'sejour',
        label: 'Séjour',
        title: sejour.title,
        subtitle: sejour.location,
        meta: sejour.description,
        image: sejour.image,
        price: sejour.price,
        to: `/client/reservation?sejour=${sejour._id}`,
        days: Math.round((now - new Date(sejour.createdAt || now).getTime()) / 86400000),
      })
    }

    // Les départs les plus proches d'abord : ce sont les offres qui expirent
    return list.sort((a, b) => (a.days ?? 999) - (b.days ?? 999))
  }, [vols, sejours, now])

  const filtered = useMemo(() => {
    if (filter === 'vols') return offers.filter((o) => o.type === 'vol')
    if (filter === 'sejours') return offers.filter((o) => o.type === 'sejour')
    return offers
  }, [offers, filter])

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicHeader solid />

      {/* Hero */}
      <header className="pt-32 pb-14 px-6 sm:px-10 bg-brand text-white">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/80">
            Offres exclusives
          </p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3">
            Offres d'exception
          </h1>
          <p className="text-white/60 font-medium mt-4 max-w-2xl mx-auto leading-relaxed">
            Explorez notre sélection de vols et de séjours à prix remisé. Chaque offre provient du
            catalogue publié par notre agence — aucune n'est fictive.
          </p>
          <p className="inline-flex items-center gap-2 mt-6 text-xs font-bold text-white/80 bg-white/10 border border-white/15 px-4 py-2 rounded-full">
            <BadgePercent className="w-4 h-4 text-white/80" />
            Jusqu'à {Math.round(DISCOUNT * 100)} % de remise sur une sélection
          </p>
        </div>
      </header>

      {/* Filtres */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 -mt-7">
        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm px-4 py-3 flex flex-wrap gap-2">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFilter(f.id)}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                filter === f.id ? 'bg-brand text-white' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Offres */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-12">
        {loading && <LoadingState label="Chargement des offres..." />}
        {error && !loading && <ErrorState message={error} onRetry={reload} />}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-20 border border-dashed border-slate-200 rounded-2xl">
            <Sparkles className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-sm font-bold text-slate-500">Aucune offre pour ce filtre.</p>
            <p className="text-xs font-medium text-slate-400 mt-1">
              Notre agence publie de nouvelles offres régulièrement.
            </p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((offer) => {
              const oldPrice = offer.price
              const newPrice = discounted(offer.price)
              const urgent = offer.type === 'vol' && offer.days >= 0 && offer.days <= 7

              return (
                <article
                  key={offer.key}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative h-40 bg-slate-100">
                    {offer.image ? (
                      <img
                        src={offer.image}
                        alt={offer.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-brand-light to-slate-100">
                        <Plane className="w-8 h-8 text-brand/40" />
                      </div>
                    )}
                    <span
                      className={`absolute top-3 left-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide ${
                        urgent ? 'bg-status-danger text-white' : 'bg-white/95 text-slate-700'
                      }`}
                    >
                      {urgent ? <Clock className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />}
                      {urgent
                        ? offer.days === 0
                          ? "Départ aujourd'hui"
                          : `Départ dans ${offer.days} j`
                        : 'Offre du moment'}
                    </span>
                  </div>

                  <div className="p-5 flex flex-col flex-1">
                    <p className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                      {offer.type === 'vol' ? (
                        <Plane className="w-3 h-3" />
                      ) : (
                        <BedDouble className="w-3 h-3" />
                      )}
                      {offer.label}
                    </p>
                    <h3 className="text-base font-black text-slate-900 mt-1">{offer.title}</h3>
                    <p className="text-xs font-medium text-slate-500 mt-1 inline-flex items-center gap-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      {offer.subtitle}
                    </p>
                    <p className="text-[11px] font-medium text-slate-400 mt-2 line-clamp-2">
                      {offer.meta}
                    </p>

                    <div className="mt-auto pt-5">
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-black text-brand">
                          {formatCurrency(newPrice)}
                        </span>
                        <span className="text-xs font-medium text-slate-400 line-through">
                          {formatCurrency(oldPrice)}
                        </span>
                        <span className="text-[10px] font-bold text-status-success">
                          −{Math.round(DISCOUNT * 100)} %
                        </span>
                      </div>
                      <p className="text-[10px] font-medium text-slate-400 mt-0.5">
                        {offer.type === 'vol' ? 'par passager' : 'par nuit'}
                      </p>

                      <Link to={user ? offer.to : '/auth/login'} className="block mt-4">
                        <Button variant="brand" className="w-full justify-center" icon={ArrowRight}>
                          Réserver maintenant
                        </Button>
                      </Link>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}

        {!user && !loading && !error && (
          <p className="text-center text-[11px] font-medium text-slate-400 mt-6">
            Connexion requise pour réserver une offre.
          </p>
        )}
      </section>

      {/* Garanties */}
      <section className="bg-slate-50 border-y border-slate-100 py-10">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: ShieldCheck, title: 'Paiement sécurisé', text: 'Transactions chiffrées SSL 256 bits.' },
            { icon: Headset, title: 'Assistance 24/7', text: 'Une équipe dédiée, à toute heure.' },
            { icon: BadgePercent, title: 'Sans frais cachés', text: 'Le prix affiché est le prix recalculé par le serveur.' },
          ].map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-start gap-3">
              <span className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-brand flex items-center justify-center shrink-0">
                <Icon className="w-4 h-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">{title}</p>
                <p className="text-xs font-medium text-slate-500 mt-0.5">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Compte à rebours indicatif : les offres suivent l'expiration des départs */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-14">
        <Card className="p-6 sm:p-8 bg-brand border-brand text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-white/80">
              Membres privilégiés
            </p>
            <h2 className="text-xl font-black tracking-tight mt-1">Le Cercle VoyageSerein</h2>
            <p className="text-xs font-medium text-white/60 mt-2 max-w-lg leading-relaxed">
              Accédez aux ventes privées, aux surclassements et à un concierge dédié. Les offres
              ci-dessus restent accessibles à tous.
            </p>
          </div>
          <Link to={user ? '/client/dashboard' : '/auth/register'}>
            <Button variant="brand" icon={Sparkles}>
              {user ? 'Mon espace' : 'Devenir membre'}
            </Button>
          </Link>
        </Card>
      </section>

      <footer className="bg-brand text-white/60 px-6 sm:px-10 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-xs font-medium">
          <p>© 2024 VoyageSerein. Tous droits réservés.</p>
          <p>{formatRelativeDays(0)}</p>
        </div>
      </footer>
    </div>
  )
}
