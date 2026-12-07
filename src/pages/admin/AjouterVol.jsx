import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, AlertCircle } from 'lucide-react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Select from '../../components/ui/Select'
import Card from '../../components/ui/Card'
import PageHeader from '../../components/shared/PageHeader'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import { api } from '../../services/api'
import useFetch from '../../hooks/useFetch'

const EMPTY_FORM = {
  flightNumber: '',
  airline: '',
  departureCity: '',
  destination: '',
  price: '',
  departureAt: '',
  arrivalAt: '',
  gate: '',
  aircraft: '',
  status: 'scheduled',
}

const toInputValue = (date) => {
  if (!date) return ''
  const d = new Date(date)
  const offset = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - offset).toISOString().slice(0, 16)
}

const fromVol = (vol) =>
  vol
    ? {
        flightNumber: vol.flightNumber || '',
        airline: vol.airline || '',
        departureCity: vol.departureCity || '',
        destination: vol.destination || '',
        price: String(vol.price ?? ''),
        departureAt: toInputValue(vol.departureAt),
        arrivalAt: toInputValue(vol.arrivalAt),
        gate: vol.gate || '',
        aircraft: vol.aircraft || '',
        status: vol.status || 'scheduled',
      }
    : EMPTY_FORM

function VolForm({ initial, isEdit, volId, onCancel, onSaved }) {
  const [form, setForm] = useState(() => fromVol(initial))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { id, value } = event.target
    setForm((prev) => ({ ...prev, [id]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.flightNumber || !form.airline || !form.departureCity || !form.destination) {
      setError('Renseignez le numéro de vol, la compagnie, la ville de départ et la destination.')
      return
    }
    if (!form.departureAt) {
      setError('La date de départ est requise.')
      return
    }

    const payload = {
      ...form,
      price: Number(form.price) || 0,
      departureAt: new Date(form.departureAt).toISOString(),
      arrivalAt: form.arrivalAt ? new Date(form.arrivalAt).toISOString() : undefined,
    }

    try {
      setSaving(true)
      if (isEdit) {
        await api.patch(`/vols/${volId}`, payload)
      } else {
        await api.post('/vols', payload)
      }
      onSaved()
    } catch (err) {
      setError(err?.message || "Erreur lors de l'enregistrement du vol.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input id="flightNumber" label="Numéro de vol" placeholder="AF274" value={form.flightNumber} onChange={handleChange} />
          <Input id="airline" label="Compagnie" placeholder="Air France" value={form.airline} onChange={handleChange} />
          <Input id="departureCity" label="Ville de départ" placeholder="Paris (CDG)" value={form.departureCity} onChange={handleChange} />
          <Input id="destination" label="Destination" placeholder="Tokyo (HND)" value={form.destination} onChange={handleChange} />
          <Input id="price" label="Prix (€) par passager" type="number" min="0" placeholder="890" value={form.price} onChange={handleChange} />
          <Input id="gate" label="Porte d'embarquement" placeholder="C-12" value={form.gate} onChange={handleChange} />
          <Input id="departureAt" label="Départ" type="datetime-local" value={form.departureAt} onChange={handleChange} />
          <Input id="arrivalAt" label="Arrivée" type="datetime-local" value={form.arrivalAt} onChange={handleChange} />
          <Input id="aircraft" label="Appareil" placeholder="Boeing 787-9" value={form.aircraft} onChange={handleChange} />
          <Select id="status" label="Statut" value={form.status} onChange={handleChange}>
            <option value="scheduled">Programmé</option>
            <option value="delayed">Retardé</option>
            <option value="cancelled">Annulé</option>
          </Select>
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-rose-50 border border-rose-100 text-rose-700 px-4 py-3 rounded-xl text-xs font-semibold">
            <AlertCircle className="w-4 h-4" /> {error}
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <Button variant="outline" onClick={onCancel}>
            Annuler
          </Button>
          <Button type="submit" variant="brand" loading={saving}>
            {isEdit ? 'Enregistrer les modifications' : 'Créer le vol'}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default function AjouterVol() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const { data: existing, loading, error } = useFetch(id ? `/vols/${id}` : null, {
    enabled: isEdit,
  })

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <PageHeader
        title={isEdit ? 'Modifier le vol' : 'Nouveau vol'}
        breadcrumb={['Administration', 'Vols', isEdit ? 'Modifier' : 'Ajouter']}
        subtitle="Renseignez les informations commerciales du vol."
        actions={
          <Button variant="ghost" icon={ArrowLeft} onClick={() => navigate('/admin/vols')}>
            Retour
          </Button>
        }
      />

      {isEdit && loading && <LoadingState label="Chargement du vol..." />}
      {isEdit && error && <ErrorState message={error} />}
      {(!isEdit || existing) && (
        <VolForm
          key={existing?._id || 'new'}
          initial={existing}
          isEdit={isEdit}
          volId={id}
          onCancel={() => navigate('/admin/vols')}
          onSaved={() => navigate('/admin/vols')}
        />
      )}
    </div>
  )
}
