import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import {
  Lock,
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  Plane,
  BedDouble,
  Headset,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import CheckoutSteps from '../../components/shared/CheckoutSteps'
import { api } from '../../services/api'
import { formatCurrency } from '../../lib/format'

export default function Paiement() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()

  const itemId = searchParams.get('id')
  const type = searchParams.get('type') || 'vol'
  const travelers = Math.max(1, Number(searchParams.get('travelers')) || 1)
  const options = {
    baggage: searchParams.get('baggage') === 'true',
    insurance: searchParams.get('insurance') === 'true',
  }

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(Boolean(itemId))
  const [loadError, setLoadError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [payError, setPayError] = useState('')
  const [form, setForm] = useState({ cardNumber: '', holder: '', expiry: '', cvc: '' })

  useEffect(() => {
    let cancelled = false
    const path = type === 'sejour' ? `/sejours/${itemId}` : `/vols/${itemId}`
    if (!itemId) return undefined

    api
      .get(path)
      .then((data) => {
        if (!cancelled) setItem(data)
      })
      .catch((err) => {
        if (!cancelled) setLoadError(err?.message || 'Impossible de charger la prestation.')
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })

    return () => {
      cancelled = true
    }
  }, [itemId, type])

  const total = item
    ? ((Number(item.price) || 0) +
        (options.baggage ? 50 : 0) +
        (options.insurance ? 30 : 0)) *
      travelers
    : 0

  const handleChange = (event) => {
    const { id, value } = event.target
    setForm((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setPayError('')

    try {
      const reservation = await api.post('/reservations', {
        volId: type === 'vol' ? itemId : undefined,
        sejourId: type === 'sejour' ? itemId : undefined,
        travelers,
        options,
      })
      navigate(`/client/confirmation?id=${reservation._id}`)
    } catch (err) {
      setPayError(err?.message || 'Le paiement a échoué. Veuillez réessayer.')
    } finally {
      setSubmitting(false)
    }
  }

  if (!itemId) return <ErrorState message="Aucune prestation sélectionnée." />
  if (loading) return <LoadingState label="Chargement du paiement sécurisé..." />
  if (loadError) return <ErrorState message={loadError} />

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-fade-in">
      <CheckoutSteps current={2} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <p className="text-[11px] font-black text-brand uppercase tracking-widest">Paiement</p>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight mt-1">Paiement sécurisé</h1>
            <p className="text-xs font-semibold text-slate-400 mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-status-success" />
              Vos informations sont chiffrées et ne sont jamais stockées.
            </p>
          </div>

          <Card className="p-6">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex items-center gap-2 text-xs font-black text-slate-700 uppercase tracking-wider">
                <Lock className="w-4 h-4 text-brand" /> Carte bancaire
              </div>

              <Input
                id="cardNumber"
                label="Numéro de carte"
                icon={CreditCard}
                placeholder="4242 4242 4242 4242"
                value={form.cardNumber}
                onChange={handleChange}
                disabled={submitting}
              />
              <Input
                id="holder"
                label="Titulaire de la carte"
                placeholder="Julien Lahaye"
                value={form.holder}
                onChange={handleChange}
                disabled={submitting}
              />
              <div className="grid grid-cols-2 gap-4">
                <Input
                  id="expiry"
                  label="Expiration"
                  placeholder="MM/AA"
                  value={form.expiry}
                  onChange={handleChange}
                  disabled={submitting}
                />
                <Input
                  id="cvc"
                  label="CVC"
                  placeholder="123"
                  value={form.cvc}
                  onChange={handleChange}
                  disabled={submitting}
                />
              </div>

              {payError && (
                <div className="flex items-center gap-2 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold">
                  <AlertCircle className="w-4 h-4" /> {payError}
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
                <Button type="submit" loading={submitting} size="lg" className="w-full sm:w-auto sm:flex-1">
                  {submitting ? 'Traitement...' : `Payer ${formatCurrency(total)}`}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  icon={ArrowLeft}
                  onClick={() => navigate(-1)}
                  disabled={submitting}
                >
                  Retour
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
        <Card className="p-6 sticky top-24 space-y-5">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center">
              {type === 'sejour' ? <BedDouble className="w-4 h-4" /> : <Plane className="w-4 h-4" />}
            </span>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-wider">
                {type === 'sejour' ? 'Séjour' : 'Vol'}
              </p>
              <p className="text-xs font-black text-slate-900">
                {item?.title || item?.flightNumber || '—'}
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs font-bold">
            <div className="flex justify-between">
              <span className="text-slate-400">Prix de base</span>
              <span className="text-slate-900">{formatCurrency(item?.price)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Voyageurs</span>
              <span className="text-slate-900">x{travelers}</span>
            </div>
            {options.baggage && (
              <div className="flex justify-between text-brand">
                <span>Bagages</span>
                <span>+{formatCurrency(50 * travelers)}</span>
              </div>
            )}
            {options.insurance && (
              <div className="flex justify-between text-emerald-600">
                <span>Assurance</span>
                <span>+{formatCurrency(30 * travelers)}</span>
              </div>
            )}
          </div>

          <div className="flex justify-between items-baseline pt-4 border-t border-slate-100">
            <span className="text-xs font-black text-slate-500 uppercase">À payer</span>
            <span className="text-2xl font-black text-brand">{formatCurrency(total)}</span>
          </div>

          <div className="bg-emerald-50/70 border border-emerald-100 p-4 rounded-xl flex gap-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <p className="text-[11px] font-semibold text-emerald-800 leading-relaxed">
              Paiement sécurisé par cryptage SSL 256 bits. Vos données bancaires ne sont jamais
              stockées.
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-xl">
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">
              Politique de remboursement
            </p>
            <p className="text-[11px] font-semibold text-slate-500 leading-relaxed">
              Annulation gratuite jusqu'à 24h avant le départ. Les options bagages et assurance ne
              sont pas remboursables.
            </p>
          </div>
        </Card>

        {/* Panneau d'aide — maquette « Besoin d'aide ? » */}
        <Card className="p-5 flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-lg bg-brand-light text-brand flex items-center justify-center shrink-0">
            <Headset className="w-4 h-4" />
          </span>
          <div>
            <p className="text-sm font-black text-slate-900">Besoin d'aide ?</p>
            <p className="text-[11px] font-semibold text-slate-500 leading-relaxed mt-0.5">
              Notre service client est disponible 24/7 pour vous assister.
            </p>
          </div>
        </Card>
        </div>
    </div>
    </div>
  )
}
