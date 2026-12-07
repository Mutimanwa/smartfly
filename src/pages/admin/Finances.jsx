import { useState } from 'react'
import {
  Wallet,
  Clock,
  TrendingDown,
  Receipt,
  Search,
  Download,
  Plane,
  BedDouble,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Tabs from '../../components/ui/Tabs'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import Table from '../../components/shared/Table'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import {
  formatCurrency,
  formatShortDate,
  referenceOf,
  RESERVATION_STATUS,
} from '../../lib/format'

const KPI_ICONS = { Wallet, Clock, TrendingDown, Receipt }

const TABS = [
  { value: 'all', label: 'Toutes' },
  { value: 'confirmed', label: 'Confirmées' },
  { value: 'pending', label: 'En attente' },
  { value: 'cancelled', label: 'Annulées' },
]

export default function AdminFinances() {
  const { data, loading, error, reload } = useFetch('/stats/financials')
  const [tab, setTab] = useState('all')
  const [query, setQuery] = useState('')

  if (loading) return <LoadingState label="Analyse des flux en cours..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const kpis = data?.kpis || []
  const transactions = data?.transactions || []
  const chart = data?.monthlyChart || { labels: [], vols: [], sejours: [] }

  const maxValue = Math.max(
    1,
    ...chart.labels.map((_, index) => (chart.vols[index] || 0) + (chart.sejours[index] || 0))
  )

  const filtered = transactions.filter((transaction) => {
    const matchStatus = tab === 'all' || transaction.status === tab
    const haystack = `${transaction.client} ${transaction.email} ${referenceOf(transaction)} ${transaction.details}`
    const matchQuery = !query || haystack.toLowerCase().includes(query.toLowerCase())
    return matchStatus && matchQuery
  })

  const handleExport = () => {
    const header = 'reference,client,email,type,detail,montant,statut,date'
    const rows = filtered.map((transaction) => [
      referenceOf(transaction),
      transaction.client,
      transaction.email,
      transaction.type,
      transaction.details,
      transaction.amount,
      transaction.status,
      new Date(transaction.date).toISOString(),
    ])
    const csv = [header, ...rows.map((row) => row.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'finances-smartfly.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Gestion des finances"
        breadcrumb={['Administration', 'Finances']}
        subtitle="Suivez le chiffre d'affaires, les encaissements et les transactions."
        actions={
          <Button variant="outline" icon={Download} onClick={handleExport}>
            Exporter le rapport
          </Button>
        }
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = KPI_ICONS[kpi.iconKey] || Wallet
          return (
            <StatCard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              icon={Icon}
              iconBg={kpi.iconBg}
              description={kpi.description}
            />
          )
        })}
      </div>

      <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h2 className="text-base font-black text-slate-900">Revenus mensuels</h2>
            <p className="text-[11px] font-semibold text-slate-400 mt-0.5">
              Comparaison vols et séjours sur les 6 derniers mois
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

        <div className="h-60 flex items-end justify-between gap-2 border-b border-slate-100 pb-2">
          {chart.labels.map((label, index) => (
            <div key={label} className="flex flex-col items-center flex-1 group">
              <div className="flex items-end justify-center gap-1 w-full h-52">
                <div
                  className="w-4 md:w-7 bg-brand rounded-t-sm transition-all duration-300 group-hover:opacity-80"
                  style={{
                    height: `${Math.max(((chart.vols[index] || 0) / maxValue) * 100, 2)}%`,
                  }}
                  title={formatCurrency(chart.vols[index])}
                />
                <div
                  className="w-4 md:w-7 bg-emerald-400 rounded-t-sm transition-all duration-300 group-hover:opacity-80"
                  style={{
                    height: `${Math.max(((chart.sejours[index] || 0) / maxValue) * 100, 2)}%`,
                  }}
                  title={formatCurrency(chart.sejours[index])}
                />
              </div>
              <span className="text-[10px] mt-2 font-bold text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Tabs tabs={TABS} value={tab} onChange={setTab} />
        <div className="relative w-full lg:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Client, référence, détail..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-brand focus:outline-none"
          />
        </div>
      </div>

      <Table
        headers={['Référence', 'Client', 'Type', 'Détail', 'Montant', 'Date', 'Statut']}
        empty={filtered.length === 0}
        emptyLabel="Aucune transaction ne correspond à vos filtres"
      >
        {filtered.map((transaction) => {
          const status = RESERVATION_STATUS[transaction.status] || RESERVATION_STATUS.pending
          return (
            <tr key={transaction._id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 font-mono font-black text-brand whitespace-nowrap">
                {referenceOf(transaction)}
              </td>
              <td className="px-6 py-4">
                <p className="text-xs font-bold text-slate-900">{transaction.client}</p>
                <p className="text-[10px] font-semibold text-slate-400">{transaction.email}</p>
              </td>
              <td className="px-6 py-4">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700">
                  {transaction.type === 'sejour' ? (
                    <BedDouble className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Plane className="w-3.5 h-3.5 text-brand" />
                  )}
                  {transaction.type === 'sejour' ? 'Séjour' : 'Vol'}
                </span>
              </td>
              <td className="px-6 py-4 text-xs font-semibold text-slate-600">
                {transaction.details}
              </td>
              <td className="px-6 py-4 font-black text-slate-900">
                {formatCurrency(transaction.amount)}
              </td>
              <td className="px-6 py-4 text-xs font-bold text-slate-500">
                {formatShortDate(transaction.date)}
              </td>
              <td className="px-6 py-4">
                <Badge variant={status.variant}>{status.label}</Badge>
              </td>
            </tr>
          )
        })}
      </Table>
    </div>
  )
}
