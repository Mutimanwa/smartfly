import { useState } from 'react'
import { UserRound, Mail, ShieldCheck, KeyRound, CircleCheck, AlertCircle } from 'lucide-react'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'
import Badge from '../../components/ui/Badge'
import PageHeader from '../../components/shared/PageHeader'
import { LoadingState, ErrorState } from '../../components/shared/StateMessage'
import useFetch from '../../hooks/useFetch'
import { api } from '../../services/api'
import { useAuth } from '../../context/auth'
import { initialsOf } from '../../lib/format'

function AdminProfileForm({ profile, onSaved }) {
  const [form, setForm] = useState(() => ({
    name: profile?.name || '',
    email: profile?.email || '',
  }))
  const [saving, setSaving] = useState(false)

  const handleSave = async (event) => {
    event.preventDefault()
    setSaving(true)
    try {
      await api.patch('/auth/me', form)
      await onSaved()
    } catch (err) {
      onSaved(err)
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <Input
        id="name"
        label="Nom complet"
        icon={UserRound}
        value={form.name}
        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
      />
      <Input
        id="email"
        label="Adresse email"
        type="email"
        icon={Mail}
        value={form.email}
        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
      />
      <div className="flex justify-end">
        <Button type="submit" loading={saving}>
          Sauvegarder
        </Button>
      </div>
    </form>
  )
}

export default function AdminParametres() {
  const { refreshUser } = useAuth()
  const { data: profile, loading, error, reload } = useFetch('/auth/me')
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' })
  const [feedback, setFeedback] = useState(null)
  const [savingPassword, setSavingPassword] = useState(false)

  const handleProfileSaved = async (err) => {
    if (err) {
      setFeedback({ type: 'error', message: err?.message || 'Impossible de sauvegarder.' })
      return
    }
    await refreshUser()
    setFeedback({ type: 'success', message: 'Profil administrateur mis à jour.' })
  }

  const handlePassword = async (event) => {
    event.preventDefault()
    setSavingPassword(true)
    setFeedback(null)
    try {
      await api.patch('/auth/me/password', passwords)
      setPasswords({ currentPassword: '', newPassword: '' })
      setFeedback({ type: 'success', message: 'Mot de passe mis à jour.' })
    } catch (err) {
      setFeedback({ type: 'error', message: err?.message || 'Impossible de changer le mot de passe.' })
    } finally {
      setSavingPassword(false)
    }
  }

  if (loading) return <LoadingState label="Chargement du profil administrateur..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Paramètres du compte"
        breadcrumb={['Administration', 'Paramètres']}
        subtitle="Gérez vos identifiants et la sécurité de votre compte."
      />

      {feedback && (
        <div
          className={`flex items-center gap-2 px-4 py-3 rounded-xl text-xs font-semibold border ${
            feedback.type === 'success'
              ? 'bg-emerald-50 border-emerald-100 text-emerald-700'
              : 'bg-rose-50 border-rose-100 text-rose-700'
          }`}
        >
          {feedback.type === 'success' ? (
            <CircleCheck className="w-4 h-4" />
          ) : (
            <AlertCircle className="w-4 h-4" />
          )}
          {feedback.message}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 lg:col-span-2">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-brand text-white flex items-center justify-center font-black text-xl">
              {initialsOf(profile?.name)}
            </div>
            <div>
              <h2 className="text-sm font-black text-slate-900">{profile?.name}</h2>
              <div className="mt-1">
                <Badge variant="info">Administrateur</Badge>
              </div>
            </div>
          </div>

          <AdminProfileForm key={profile?._id} profile={profile} onSaved={handleProfileSaved} />
        </Card>

        <Card className="p-6">
          <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-4">
            <ShieldCheck className="w-4 h-4 text-brand" /> Sécurité
          </h2>
          <form onSubmit={handlePassword} className="space-y-4">
            <Input
              id="currentPassword"
              label="Mot de passe actuel"
              type="password"
              icon={KeyRound}
              value={passwords.currentPassword}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, currentPassword: e.target.value }))
              }
            />
            <Input
              id="newPassword"
              label="Nouveau mot de passe"
              type="password"
              icon={KeyRound}
              value={passwords.newPassword}
              onChange={(e) => setPasswords((prev) => ({ ...prev, newPassword: e.target.value }))}
            />
            <Button
              type="submit"
              variant="outline"
              className="w-full"
              loading={savingPassword}
              disabled={!passwords.currentPassword || !passwords.newPassword}
            >
              Mettre à jour
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
