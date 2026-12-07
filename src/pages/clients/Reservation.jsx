import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Users,
  Plus,
  Trash2,
  Plane,
  BedDouble,
  Sparkles,
  Luggage,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import CheckoutSteps from '../../components/shared/CheckoutSteps'
import { api } from '../../services/api'
import {
  formatCurrency,
  formatDate,
  formatTime,
  formatDuration,
} from '../../lib/format'

const BAGGAGE_PRICE = 50
const INSURANCE_PRICE = 30

export default function Reservation() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const volId = searchParams.get('vol')
  const sejourId = searchParams.get('sejour')

  const hasSelection = Boolean(volId || sejourId)
  const [item, setItem] = useState(null)
  const [type] = useState(volId ? 'vol' : sejourId ? 'sejour' : null)
  const [loading, setLoading] = useState(hasSelection)
  const [error, setError] = useState('')
  const [passengers, setPassengers] = useState([{ firstName: '', lastName: '', email: '' }])
  const [options, setOptions] = useState({ baggage: false, insurance: false })
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    let cancelled = false
    const path = volId ? `/vols/${volId}` : sejourId ? `/sejours/${sejourId}` : null
    if (!path) return undefined

    api
      .get(path)
      .then((data) => {
        if (cancelled) return
        setItem(data)
      })
      .catch((err) => {
        if (cancelled) return
        setError(err?.message || 'Impossible de charger cette offre.')
      })
      .finally(() => {
        if (cancelled) return
        setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [volId, sejourId])

  const travelers = passengers.length

  const total = useMemo(() => {
    if (!item) return 0
    const base = Number(item.price) || 0
    const extra = (options.baggage ? BAGGAGE_PRICE : 0) + (options.insurance ? INSURANCE_PRICE : 0)
    return (base + extra) * travelers
  }, [item, options, travelers])

  const handlePassengerChange = (index, field, value) => {
    setPassengers((prev) =>
      prev.map((passenger, i) => (i === index ? { ...passenger, [field]: value } : passenger))
    )
  }

  const addPassenger = () => {
    if (passengers.length >= 9) return
    setPassengers((prev) => [...prev, { firstName: '', lastName: '', email: '' }])
  }

  const removePassenger = (index) => {
    if (passengers.length === 1) return
    setPassengers((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const incomplete = passengers.some((p) => !p.firstName.trim() || !p.lastName.trim())
    if (incomplete) {
      setSubmitError('Renseignez le prénom et le nom de chaque voyageur.')
      return
    }
    setSubmitError('')

    const params = new URLSearchParams({
      type,
      id: item._id,
      travelers: String(travelers),
      baggage: String(options.baggage),
      insurance: String(options.insurance),
      total: String(total),
    })
    navigate(`/client/paiement?${params.toString()}`)
  }

  if (!hasSelection) return <ErrorState message="Aucun vol ou séjour sélectionné." />
  if (loading) return <LoadingState label="Préparation de votre dossier..." />
  if (error) return <ErrorState message={error} />

  const isVol = type === 'vol'

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <CheckoutSteps current={1} />

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-200 pb-6">
        <div>
          <p className="text-[11px] font-black text-brand uppercase tracking-widest">Voyageurs</p>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">Votre réservation</h1>
        </div>
        <div className="text-left sm:text-right">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block">
            Total estimé
          </span>
          <span className="text-3xl font-black text-slate-900 tracking-tight">
            {formatCurrency(total)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="flex items-center gap-2 text-sm font-black text-slate-900">
                <Users className="w-4 h-4 text-brand" /> Voyageurs ({travelers})
              </h2>
              <Button
                type="button"
                variant="light"
                size="sm"
                icon={Plus}
                onClick={addPassenger}
                disabled={passengers.length >= 9}
              >
                Ajouter
              </Button>
            </div>

            <div className="space-y-4">
              {passengers.map((passenger, index) => (
                <div key={index} className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-black text-slate-400 uppercase tracking-wider">
                      Voyageur {index + 1}
                    </span>
                    {passengers.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removePassenger(index)}
                        className="text-slate-400 hover:text-status-danger transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <Input
                      id={`firstName-${index}`}
                      label="Prénom"
                      placeholder="Julien"
                      value={passenger.firstName}
                      onChange={(e) => handlePassengerChange(index, 'firstName', e.target.value)}
                    />
                    <Input
                      id={`lastName-${index}`}
                      label="Nom"
                      placeholder="Lahaye"
                      value={passenger.lastName}
                      onChange={(e) => handlePassengerChange(index, 'lastName', e.target.value)}
                    />
                    <Input
                      id={`email-${index}`}
                      label="Email"
                      type="email"
                      placeholder="vous@exemple.com"
                      value={passenger.email}
                      onChange={(e) => handlePassengerChange(index, 'email', e.target.value)}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-5">
              <Sparkles className="w-4 h-4 text-gold" /> Options
            </h2>
            <div className="space-y-3">
              <label className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 hover:border-brand/30 transition-colors cursor-pointer">
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center">
                    <Luggage className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-black text-slate-900">Bagage supplémentaire</span>
                    <span className="block text-[11px] font-semibold text-slate-400">
                      +{formatCurrency(BAGGAGE_PRICE)} par voyageur
                    </span>
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={options.baggage}
                  onChange={(e) => setOptions((prev) => ({ ...prev, baggage: e.target.checked }))}
                  className="w-4 h-4 accent-brand"
                />
              </label>

              <label className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 hover:border-brand/30 transition-colors cursor-pointer">
                <span className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span>
                    <span className="block text-xs font-black text-slate-900">Assurance annulation</span>
                    <span className="block text-[11px] font-semibold text-slate-400">
                      +{formatCurrency(INSURANCE_PRICE)} par voyageur
                    </span>
                  </span>
                </span>
                <input
                  type="checkbox"
                  checked={options.insurance}
                  onChange={(e) => setOptions((prev) => ({ ...prev, insurance: e.target.checked }))}
                  className="w-4 h-4 accent-brand"
                />
              </label>
            </div>
          </Card>

          {submitError && (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold">
              <AlertCircle className="w-4 h-4" /> {submitError}
            </div>
          )}

          <div className="flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              icon={ArrowLeft}
              onClick={() => navigate(isVol ? '/client/vols' : '/client/sejours')}
            >
              Retour
            </Button>
            <Button type="submit" variant="brand" size="lg" icon={ArrowRight} className="flex-row-reverse">
              Continuer vers le paiement
            </Button>
          </div>
        </form>

        <div>
          <Card className="sticky top-24 overflow-hidden">
            <div className="h-40 relative">
              <img
                src={
                  item.image ||
                  (isVol
                    ? 'https://images.unsplash.com/photo-1436491865332-7a61a109c05e?auto=format&fit=crop&w=800&q=80'
                    : 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80')
                }
                alt={item.title || item.destination}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-navy/70 to-transparent" />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 bg-white/20 backdrop-blur text-white text-[10px] font-black px-3 py-1 rounded-lg uppercase tracking-widest">
                {isVol ? <Plane className="w-3 h-3" /> : <BedDouble className="w-3 h-3" />}
                {isVol ? 'Vol' : 'Séjour'}
              </span>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <h3 className="text-base font-black text-slate-900 leading-tight">
                  {item.title || `Vol vers ${item.destination}`}
                </h3>
                <p className="text-[11px] font-bold text-slate-400 mt-1 uppercase tracking-wide">
                  {item.location || item.flightNumber}
                </p>
                {isVol && (
                  <p className="text-[11px] font-semibold text-slate-500 mt-1">
                    {formatDate(item.departureAt)} · {formatTime(item.departureAt)} →{' '}
                    {formatTime(item.arrivalAt)}
                  </p>
                )}
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100 text-xs font-bold">
                <div className="flex justify-between">
                  <span className="text-slate-400">Prix de base</span>
                  <span className="text-slate-900">{formatCurrency(item.price)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Voyageurs</span>
                  <span className="text-slate-900">x{travelers}</span>
                </div>
                {isVol && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">Durée</span>
                    <span className="text-slate-900">
                      {formatDuration(item.departureAt, item.arrivalAt)}
                    </span>
                  </div>
                )}
                {options.baggage && (
                  <div className="flex justify-between text-brand">
                    <span>Bagages</span>
                    <span>+{formatCurrency(BAGGAGE_PRICE * travelers)}</span>
                  </div>
                )}
                {options.insurance && (
                  <div className="flex justify-between text-emerald-600">
                    <span>Assurance</span>
                    <span>+{formatCurrency(INSURANCE_PRICE * travelers)}</span>
                  </div>
                )}
              </div>

              <div className="flex justify-between items-baseline pt-4 border-t border-slate-100">
                <span className="text-xs font-black text-slate-500 uppercase">Total</span>
                <span className="text-2xl font-black text-brand">{formatCurrency(total)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
