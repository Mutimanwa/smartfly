import { useMemo, useState } from 'react'
import {
  Users,
  UserPlus,
  ShieldCheck,
  CircleCheck,
  Search,
  Trash2,
  Mail,
  CalendarDays,
  RefreshCw,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import Badge from '../../components/ui/Badge'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Modal from '../../components/ui/Modal'
import StatCard from '../../components/shared/StatCard'
import PageHeader from '../../components/shared/PageHeader'
import Table from '../../components/shared/Table'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { api } from '../../services/api'
import { formatShortDate, initialsOf, RESERVATION_STATUS } from '../../lib/format'

export default function AdminClients() {
  const { data, loading, error, reload, setData } = useFetch('/users')
  const { data: reservations } = useFetch('/reservations/admin')
  const [query, setQuery] = useState('')
  const [roleFilter, setRoleFilter] = useState('all')
  const [busyId, setBusyId] = useState(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [createForm, setCreateForm] = useState({
    name: '',
    email: '',
    password: '',
    role: 'client',
  })
  const [createError, setCreateError] = useState('')
  const [creating, setCreating] = useState(false)
  const [historyFor, setHistoryFor] = useState(null)

  const clients = useMemo(() => data || [], [data])

  const spendingByUser = useMemo(() => {
    const map = {}
    for (const reservation of reservations || []) {
      if (reservation.status === 'cancelled') continue
      const id = reservation.user?._id
      if (!id) continue
      map[id] = (map[id] || 0) + (reservation.total || 0)
    }
    return map
  }, [reservations])

  const kpis = useMemo(() => {
    const now = new Date()
    const newThisMonth = clients.filter((client) => {
      const date = new Date(client.createdAt)
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    }).length
    const admins = clients.filter((client) => client.role === 'admin').length
    const withOrders = clients.filter((client) => (spendingByUser[client._id] || 0) > 0).length
    return [
      {
        title: 'Total clients',
        value: clients.length,
        icon: Users,
        iconBg: 'bg-brand-light text-brand',
        description: 'Comptes enregistrés',
      },
      {
        title: 'Nouveaux ce mois',
        value: newThisMonth,
        icon: UserPlus,
        iconBg: 'bg-emerald-50 text-emerald-600',
        description: 'Inscriptions récentes',
      },
      {
        title: 'Administrateurs',
        value: admins,
        icon: ShieldCheck,
        iconBg: 'bg-rose-50 text-rose-600',
        description: 'Accès complet',
      },
      {
        title: 'Clients actifs',
        value: withOrders,
        icon: CircleCheck,
        iconBg: 'bg-amber-50 text-amber-600',
        description: 'Avec au moins un dossier',
      },
    ]
  }, [clients, spendingByUser])

  const filtered = clients.filter((client) => {
    const matchRole = roleFilter === 'all' || client.role === roleFilter
    const haystack = `${client.name || ''} ${client.email || ''} ${client.phone || ''}`
    const matchQuery = !query || haystack.toLowerCase().includes(query.toLowerCase())
    return matchRole && matchQuery
  })

  const handleDelete = async (client) => {
    if (!window.confirm(`Supprimer le compte de ${client.name} ?`)) return
    setBusyId(client._id)
    try {
      await api.delete(`/users/${client._id}`)
      setData((prev) => (prev || []).filter((item) => item._id !== client._id))
    } catch (err) {
      window.alert(err?.message || 'Impossible de supprimer ce compte.')
    } finally {
      setBusyId(null)
    }
  }

  const handleRoleChange = async (client, role) => {
    setBusyId(client._id)
    try {
      const updated = await api.patch(`/users/${client._id}/role`, { role })
      setData((prev) => (prev || []).map((item) => (item._id === client._id ? updated : item)))
    } catch (err) {
      window.alert(err?.message || 'Impossible de modifier le rôle.')
    } finally {
      setBusyId(null)
    }
  }

  const handleCreate = async (event) => {
    event.preventDefault()
    setCreateError('')
    if (!createForm.name || !createForm.email || !createForm.password) {
      setCreateError('Tous les champs sont requis.')
      return
    }
    try {
      setCreating(true)
      await api.post('/users', createForm)
      setCreateOpen(false)
      setCreateForm({ name: '', email: '', password: '', role: 'client' })
      reload()
    } catch (err) {
      setCreateError(err?.message || 'Impossible de créer ce compte.')
    } finally {
      setCreating(false)
    }
  }

  if (loading) return <LoadingState label="Chargement des clients..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const historyReservations = (reservations || []).filter(
    (reservation) => reservation.user?._id === historyFor?._id
  )

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Gestion des clients"
        breadcrumb={['Administration', 'Clients']}
        subtitle="Gérez la base voyageurs, les rôles et l'historique d'achat."
        actions={
          <Button variant="brand" icon={UserPlus} onClick={() => setCreateOpen(true)}>
            Nouveau client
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

      <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-sm flex flex-col sm:flex-row justify-between gap-3">
        <div className="relative w-full sm:max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            placeholder="Nom, email, téléphone..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-sm font-semibold focus:bg-white focus:border-brand focus:outline-none"
          />
        </div>
        <div className="flex items-center gap-3">
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 focus:outline-none cursor-pointer"
          >
            <option value="all">Tous les rôles</option>
            <option value="client">Clients</option>
            <option value="admin">Administrateurs</option>
          </select>
          <Button variant="outline" icon={RefreshCw} onClick={reload}>
            Actualiser
          </Button>
        </div>
      </div>

      <Table
        headers={['Client', 'Rôle', 'Inscription', 'Total dépensé', 'Actions']}
        empty={filtered.length === 0}
        emptyLabel="Aucun client ne correspond à votre recherche"
      >
        {filtered.map((client) => (
          <tr key={client._id} className="hover:bg-slate-50/50 transition-colors">
            <td className="px-6 py-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-brand-light text-brand flex items-center justify-center font-black text-[11px]">
                  {initialsOf(client.name)}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900">{client.name}</p>
                  <p className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                    <Mail className="w-3 h-3" /> {client.email}
                  </p>
                </div>
              </div>
            </td>
            <td className="px-6 py-4">
              <select
                value={client.role}
                disabled={busyId === client._id}
                onChange={(e) => handleRoleChange(client, e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-700 px-2 py-1 cursor-pointer focus:outline-none disabled:opacity-50"
              >
                <option value="client">Client</option>
                <option value="admin">Admin</option>
              </select>
            </td>
            <td className="px-6 py-4 text-xs font-bold text-slate-500">
              {formatShortDate(client.createdAt)}
            </td>
            <td className="px-6 py-4 font-black text-slate-900">
              {`${(spendingByUser[client._id] || 0).toLocaleString('fr-FR')} €`}
            </td>
            <td className="px-6 py-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setHistoryFor(client)}
                  title="Historique"
                  className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-brand hover:border-brand/30 transition-colors cursor-pointer"
                >
                  <CalendarDays className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(client)}
                  disabled={busyId === client._id}
                  title="Supprimer"
                  className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:text-status-danger hover:border-status-danger/30 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </Table>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Créer un compte"
        description="Le compte peut être un client ou un administrateur."
        footer={
          <>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Annuler
            </Button>
            <Button variant="brand" loading={creating} onClick={handleCreate}>
              Créer le compte
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreate} className="space-y-4">
          <Input
            id="name"
            label="Nom complet"
            value={createForm.name}
            onChange={(e) => setCreateForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <Input
            id="email"
            label="Email"
            type="email"
            value={createForm.email}
            onChange={(e) => setCreateForm((prev) => ({ ...prev, email: e.target.value }))}
          />
          <Input
            id="password"
            label="Mot de passe"
            type="password"
            value={createForm.password}
            onChange={(e) => setCreateForm((prev) => ({ ...prev, password: e.target.value }))}
          />
          <Select
            id="role"
            label="Rôle"
            value={createForm.role}
            onChange={(e) => setCreateForm((prev) => ({ ...prev, role: e.target.value }))}
          >
            <option value="client">Client</option>
            <option value="admin">Administrateur</option>
          </Select>
          {createError && <p className="text-xs font-bold text-rose-600">{createError}</p>}
        </form>
      </Modal>

      <Modal
        open={Boolean(historyFor)}
        onClose={() => setHistoryFor(null)}
        title={historyFor ? `Historique · ${historyFor.name}` : ''}
        description="Réservations enregistrées pour ce client"
        footer={
          <Button variant="outline" onClick={() => setHistoryFor(null)}>
            Fermer
          </Button>
        }
      >
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {historyReservations.map((reservation) => {
            const status = RESERVATION_STATUS[reservation.status] || RESERVATION_STATUS.pending
            return (
              <div
                key={reservation._id}
                className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100"
              >
                <div>
                  <p className="text-xs font-black text-slate-900">
                    {reservation.sejour?.title || reservation.vol?.destination || '—'}
                  </p>
                  <p className="text-[10px] font-semibold text-slate-400">
                    {formatShortDate(reservation.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-black text-slate-900">
                    {`${(reservation.total || 0).toLocaleString('fr-FR')} €`}
                  </p>
                  <Badge variant={status.variant}>{status.label}</Badge>
                </div>
              </div>
            )
          })}
          {historyReservations.length === 0 && (
            <p className="text-xs font-bold text-slate-400 text-center py-6">
              Aucune réservation pour ce client.
            </p>
          )}
        </div>
      </Modal>
    </div>
  )
}
