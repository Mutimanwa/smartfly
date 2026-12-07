import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, AlertCircle } from 'lucide-react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'
import PageHeader from '../../components/shared/PageHeader'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import { api } from '../../services/api'
import useFetch from '../../hooks/useFetch'

const fromSejour = (sejour) => ({
  title: sejour?.title || '',
  location: sejour?.location || '',
  price: String(sejour?.price ?? ''),
  image: sejour?.image || '',
  description: sejour?.description || '',
  available: sejour?.available !== false,
})

function SejourForm({ initial, isEdit, sejourId, onCancel, onSaved }) {
  const [form, setForm] = useState(() => fromSejour(initial))
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { id, value, type, checked } = event.target
    setForm((prev) => ({ ...prev, [id]: type === 'checkbox' ? checked : value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!form.title.trim() || !form.location.trim()) {
      setError('Le titre et la localisation sont requis.')
      return
    }
    if (form.price === '' || Number(form.price) < 0) {
      setError('Renseignez un prix valide.')
      return
    }

    const payload = {
      title: form.title,
      location: form.location,
      price: Number(form.price),
      image: form.image,
      description: form.description,
      available: form.available,
    }

    try {
      setSaving(true)
      if (isEdit) {
        await api.patch(`/sejours/${sejourId}`, payload)
      } else {
        await api.post('/sejours', payload)
      }
      onSaved()
    } catch (err) {
      setError(err?.message || "Erreur lors de l'enregistrement du séjour.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <Card className="p-6">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input id="title" label="Nom de l'établissement" placeholder="Park Hyatt Tokyo" value={form.title} onChange={handleChange} />
          <Input id="location" label="Localisation" placeholder="Tokyo, Japon" value={form.location} onChange={handleChange} />
          <Input id="price" label="Prix par personne (€)" type="number" min="0" placeholder="540" value={form.price} onChange={handleChange} />
          <Input id="image" label="URL de l'image" placeholder="https://..." value={form.image} onChange={handleChange} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="description" className="text-xs font-bold text-slate-600 tracking-wide">
            Description
          </label>
          <textarea
            id="description"
            rows="4"
            placeholder="Décrivez l'expérience unique de cet établissement..."
            value={form.description}
            onChange={handleChange}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:bg-white focus:border-brand focus:ring-2 focus:ring-brand/10 focus:outline-none resize-none"
          />
        </div>

        <label className="flex items-center justify-between gap-4 p-4 rounded-xl border border-slate-100 bg-slate-50 cursor-pointer">
          <div>
            <p className="text-xs font-black text-slate-900">Disponible à la réservation</p>
            <p className="text-[11px] font-semibold text-slate-400">
              Les séjours indisponibles n'apparaissent pas côté client.
            </p>
          </div>
          <input
            type="checkbox"
            id="available"
            checked={form.available}
            onChange={handleChange}
            className="w-4 h-4 accent-brand"
          />
        </label>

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
            {isEdit ? 'Enregistrer les modifications' : "Créer l'établissement"}
          </Button>
        </div>
      </form>
    </Card>
  )
}

export default function AjouterSejour() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEdit = Boolean(id)

  const { data: existing, loading, error } = useFetch(id ? `/sejours/${id}` : null, {
    enabled: isEdit,
  })

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <PageHeader
        title={isEdit ? 'Modifier le séjour' : 'Nouvel établissement'}
        breadcrumb={['Administration', 'Séjours', isEdit ? 'Modifier' : 'Ajouter']}
        subtitle="Décrivez l'établissement et ses tarifs."
        actions={
          <Button variant="ghost" icon={ArrowLeft} onClick={() => navigate('/admin/sejours')}>
            Retour
          </Button>
        }
      />

      {isEdit && loading && <LoadingState label="Chargement du séjour..." />}
      {isEdit && error && <ErrorState message={error} />}
      {(!isEdit || existing) && (
        <SejourForm
          key={existing?._id || 'new'}
          initial={existing}
          isEdit={isEdit}
          sejourId={id}
          onCancel={() => navigate('/admin/sejours')}
          onSaved={() => navigate('/admin/sejours')}
        />
      )}
    </div>
  )
}
