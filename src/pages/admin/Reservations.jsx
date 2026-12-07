import { useMemo, useState } from 'react'
import {
  Plane,
  BedDouble,
  ClipboardList,
  Clock,
  CircleCheck,
  Wallet,
  Search,
  Filter,
  Eye,
  Download,
} from 'lucide-react'
import Badge from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import Tabs from '../../components/ui/Tabs'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import Table from '../../components/shared/Table'
import Modal from '../../components/ui/Modal'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { api } from '../../services/api'
import {
  formatCurrency,
  formatDate,
  formatShortDate,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'

const TABS = [
  { value: 'all', label: 'Toutes' },
  { value: 'pending', label: 'En attente' },
  { value: 'confirmed', label: 'Confirmées' },
  { value: 'cancelled', label: 'Annulées' },
]

const TYPE_TABS = [
  { value: 'all', label: 'Tous types' },
  { value: 'vol', label: 'Vols', icon: Plane },
  { value: 'sejour', label: 'Séjours', icon: BedDouble },
]

export default function Reservations() {
  const { data, loading, error, reload, setData } = useFetch('/reservations/admin')
  const [statusTab, setStatusTab] = useState('all')
  const [typeTab, setTypeTab] = useState('all')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(null)
  const [updating, setUpdating] = useState(null)

  const reservations = useMemo(() => data || [], [data])

  const kpis = useMemo(() => {
    const revenue = reservations
      .filter((r) => r.status !== 'cancelled')
      .reduce((sum, r) => sum + (r.total || 0), 0)
    const confirmed = reservations.filter((r) => r.status === 'confirmed').length
    const pending = reservations.filter((r) => r.status === 'pending').length
    return [
      {
        title: 'Total réservations',
        value: reservations.length,
        icon: ClipboardList,
        iconBg: 'bg-brand-light text-brand',
        description: `${reservations.filter((r) => r.vol).length} vol(s) · ${reservations.filter((r) => r.sejour).length} séjour(s)`,
      },
      {
        title: 'Revenus générés',
        value: formatCurrency(revenue),
        icon: Wallet,
        iconBg: 'bg-emerald-50 text-emerald-600',
        description: 'Hors annulations',
      },
      {
        title: 'Confirmées',
        value: confirmed,
        icon: CircleCheck,
        iconBg: 'bg-teal-50 text-teal-600',
        description: `${reservations.length > 0 ? Math.round((confirmed / reservations.length) * 100) : 0}% du total`,
      },
      {
        title: 'En attente',
        value: pending,
        icon: Clock,
        iconBg: 'bg-amber-50 text-amber-600',
        description: 'Action admin requise',
      },
    ]
  }, [reservations])

  const filtered = useMemo(() => {
    return reservations.filter((reservation) => {
      const matchStatus = statusTab === 'all' || reservation.status === statusTab
      const matchType =
        typeTab === 'all' ||
        (typeTab === 'vol' ? Boolean(reservation.vol) : Boolean(reservation.sejour))
      const haystack = `${referenceOf(reservation)} ${reservation.user?.name || ''} ${
        reservation.user?.email || ''
      } ${reservation.sejour?.title || ''} ${reservation.vol?.destination || ''}`
      const matchQuery = !query || haystack.toLowerCase().includes(query.toLowerCase())
      return matchStatus && matchType && matchQuery
    })
  }, [reservations, statusTab, typeTab, query])

  const updateStatus = async (id, status) => {
    setUpdating(id)
    try {
      const updated = await api.patch(`/reservations/${id}/status`, { status })
      setData((prev) => (prev || []).map((r) => (r._id === id ? { ...r, ...updated } : r)))
      setSelected((prev) => (prev && prev._id === id ? { ...prev, ...updated } : prev))
    } catch (err) {
      window.alert(err?.message || 'Impossible de mettre à jour le statut.')
    } finally {
      setUpdating(null)
    }
  }

  const handleExport = () => {
    const rows = filtered.map((r) => ({
      reference: referenceOf(r),
      client: r.user?.name || '',
      email: r.user?.email || '',
      type: r.sejour ? 'Séjour' : 'Vol',
      detail: r.sejour?.title || r.vol?.flightNumber || '',
      montant: r.total || 0,
      statut: r.status,
      date: new Date(r.createdAt).toISOString(),
    }))
    const header = 'reference,client,email,type,detail,montant,statut,date'
    const csv = [header, ...rows.map((row) => Object.values(row).join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'reservations-smartfly.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  if (loading) return <LoadingState label="Chargement des réservations..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Gestion des réservations"
        breadcrumb={['Administration', 'Réservations']}
        subtitle="Suivez, filtrez et gérez l'ensemble des dossiers clients."
        actions={
          <Button variant="outline" icon={Download} onClick={handleExport}>
            Exporter CSV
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

      <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-black text-slate-400 uppercase tracking-wider">
            <Filter className="w-3.5 h-3.5" /> Statut
          </span>
          <Tabs tabs={TABS} value={statusTab} onChange={setStatusTab} />
          <Tabs tabs={TYPE_TABS} value={typeTab} onChange={setTypeTab} />
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Référence, client, destination..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-brand focus:outline-none"
          />
        </div>
      </div>

      <Table
        headers={['Référence', 'Client', 'Prestation', 'Date', 'Montant', 'Statut', 'Actions']}
        empty={filtered.length === 0}
        emptyLabel="Aucune réservation ne correspond à vos filtres"
      >
        {filtered.map((reservation) => {
          const status = RESERVATION_STATUS[reservation.status] || RESERVATION_STATUS.pending
          return (
            <tr key={reservation._id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 font-mono font-black text-brand whitespace-nowrap">
                {referenceOf(reservation)}
              </td>
              <td className="px-6 py-4">
                <p className="text-xs font-bold text-slate-900">{reservation.user?.name || '—'}</p>
                <p className="text-[10px] font-semibold text-slate-400">
                  {reservation.user?.email || ''}
                </p>
              </td>
              <td className="px-6 py-4">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  {reservation.sejour ? (
                    <BedDouble className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Plane className="w-3.5 h-3.5 text-brand" />
                  )}
                  {reservation.sejour?.title ||
                    `${reservation.vol?.departureCity || ''} — ${reservation.vol?.destination || ''}`}
                </p>
                <p className="text-[10px] font-semibold text-slate-400">
                  {reservation.travelers} voyageur(s)
                </p>
              </td>
              <td className="px-6 py-4 text-xs font-bold text-slate-500 whitespace-nowrap">
                {formatShortDate(reservation.createdAt)}
              </td>
              <td className="px-6 py-4 font-black text-slate-900">
                {formatCurrency(reservation.total)}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                  <Badge variant={status.variant}>{status.label}</Badge>
                  <select
                    value={reservation.status}
                    onChange={(e) => updateStatus(reservation._id, e.target.value)}
                    disabled={updating === reservation._id}
                    className="bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 px-2 py-1 cursor-pointer focus:outline-none disabled:opacity-50"
                  >
                    <option value="pending">En attente</option>
                    <option value="confirmed">Confirmé</option>
                    <option value="cancelled">Annulé</option>
                  </select>
                </div>
              </td>
              <td className="px-6 py-4">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Eye}
                  onClick={() => setSelected(reservation)}
                >
                  Voir
                </Button>
              </td>
            </tr>
          )
        })}
      </Table>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected ? `Dossier ${referenceOf(selected)}` : ''}
        description={selected ? formatDate(selected.createdAt) : ''}
        footer={
          <>
            <Button variant="outline" onClick={() => setSelected(null)}>
              Fermer
            </Button>
            {selected?.status === 'pending' && (
              <Button
                variant="brand"
                icon={CircleCheck}
                loading={updating === selected?._id}
                onClick={() => updateStatus(selected._id, 'confirmed')}
              >
                Confirmer
              </Button>
            )}
          </>
        }
      >
        {selected && (
          <div className="space-y-3 text-xs font-semibold">
            <div className="flex justify-between">
              <span className="text-slate-400">Client</span>
              <span className="font-bold text-slate-900">{selected.user?.name || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Email</span>
              <span className="font-bold text-slate-900">{selected.user?.email || '—'}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Prestation</span>
              <span className="font-bold text-slate-900">
                {selected.sejour?.title ||
                  `Vol ${selected.vol?.flightNumber || ''} — ${selected.vol?.destination || ''}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Voyageurs</span>
              <span className="font-bold text-slate-900">{selected.travelers}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Options</span>
              <span className="font-bold text-slate-900">
                {[
                  selected.options?.baggage ? 'Bagages' : null,
                  selected.options?.insurance ? 'Assurance' : null,
                ]
                  .filter(Boolean)
                  .join(' · ') || 'Aucune'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Statut</span>
              <Badge variant={RESERVATION_STATUS[selected.status]?.variant || 'info'}>
                {RESERVATION_STATUS[selected.status]?.label || selected.status}
              </Badge>
            </div>
            <div className="flex justify-between pt-3 border-t border-slate-100">
              <span className="text-slate-400">Montant</span>
              <span className="font-black text-slate-900 text-base">
                {formatCurrency(selected.total)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
