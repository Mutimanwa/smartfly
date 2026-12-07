import { useState } from 'react'
import {
  UserRound,
  Mail,
  Phone,
  ShieldCheck,
  KeyRound,
  Palette,
  Bell,
  Sun,
  Moon,
  Monitor,
  CircleCheck,
  AlertCircle,
} from 'lucide-react'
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

function ProfileForm({ profile, onSaved }) {
  const [form, setForm] = useState(() => ({
    name: profile?.name || '',
    email: profile?.email || '',
    phone: profile?.phone || '',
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
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          id="name"
          label="Nom complet"
          icon={UserRound}
          value={form.name}
          onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
        />
        <Input
          id="phone"
          label="Téléphone"
          icon={Phone}
          placeholder="+33 6 12 34 56 78"
          value={form.phone}
          onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
        />
      </div>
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
          Sauvegarder les modifications
        </Button>
      </div>
    </form>
  )
}

const THEMES = [
  { value: 'clair', label: 'Clair', icon: Sun },
  { value: 'sombre', label: 'Sombre', icon: Moon },
  { value: 'systeme', label: 'Système', icon: Monitor },
]

export default function Parametres() {
  const { refreshUser } = useAuth()
  const { data: profile, loading, error, reload } = useFetch('/auth/me')
  const [passwords, setPasswords] = useState({ currentPassword: '', newPassword: '' })
  const [theme, setTheme] = useState('clair')
  const [notifications, setNotifications] = useState({
    reservations: true,
    alerts: true,
    reports: false,
  })
  const [feedback, setFeedback] = useState(null)
  const [savingPassword, setSavingPassword] = useState(false)

  const handleProfileSaved = async (err) => {
    if (err) {
      setFeedback({ type: 'error', message: err?.message || 'Impossible de sauvegarder.' })
      return
    }
    await refreshUser()
    setFeedback({ type: 'success', message: 'Profil mis à jour avec succès.' })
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

  if (loading) return <LoadingState label="Initialisation de votre profil..." />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title="Mon profil"
        breadcrumb={['Espace voyageur', 'Mon profil']}
        subtitle="Gérez vos informations personnelles et vos préférences."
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
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-brand text-white flex items-center justify-center font-black text-xl">
                {initialsOf(profile?.name)}
              </div>
              <div>
                <h2 className="text-sm font-black text-slate-900">{profile?.name}</h2>
                <div className="mt-1">
                  <Badge variant={profile?.role === 'admin' ? 'gold' : 'info'}>
                    {profile?.role === 'admin' ? 'Administrateur' : 'Voyageur Premium'}
                  </Badge>
                </div>
              </div>
            </div>

            <ProfileForm key={profile?._id} profile={profile} onSaved={handleProfileSaved} />
          </Card>

          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-5">
              <span className="w-8 h-8 rounded-lg bg-brand-light text-brand flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </span>
              Sécurité
            </h2>
            <form onSubmit={handlePassword} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  onChange={(e) =>
                    setPasswords((prev) => ({ ...prev, newPassword: e.target.value }))
                  }
                />
              </div>
              <div className="flex justify-end">
                <Button
                  type="submit"
                  variant="outline"
                  loading={savingPassword}
                  disabled={!passwords.currentPassword || !passwords.newPassword}
                >
                  Mettre à jour le mot de passe
                </Button>
              </div>
            </form>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="flex items-center gap-2 text-sm font-black text-slate-900 mb-5">
              <Palette className="w-4 h-4 text-brand" /> Préférences
            </h2>

            <div className="space-y-5">
              <div>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-wider mb-2">
                  Thème
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {THEMES.map((item) => {
                    const Icon = item.icon
                    const active = theme === item.value
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => setTheme(item.value)}
                        className={`p-3 border rounded-xl text-center transition-all cursor-pointer ${
                          active
                            ? 'border-brand bg-brand-light text-brand'
                            : 'border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        <Icon className="w-4 h-4 mx-auto mb-1" />
                        <span className="text-[10px] font-black">{item.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-black text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Bell className="w-3.5 h-3.5" /> Notifications
                </p>
                <div className="space-y-2.5">
                  {[
                    { key: 'reservations', label: 'Nouvelles réservations' },
                    { key: 'alerts', label: 'Alertes système' },
                    { key: 'reports', label: 'Rapports hebdomadaires' },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between text-xs font-bold text-slate-700 cursor-pointer"
                    >
                      {item.label}
                      <input
                        type="checkbox"
                        checked={notifications[item.key]}
                        onChange={(e) =>
                          setNotifications((prev) => ({ ...prev, [item.key]: e.target.checked }))
                        }
                        className="w-4 h-4 accent-brand"
                      />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
