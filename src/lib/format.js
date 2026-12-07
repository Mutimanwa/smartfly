export const formatCurrency = (value) =>
  `${Number(value || 0).toLocaleString('fr-FR', { maximumFractionDigits: 0 })} €`

export const formatDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export const formatShortDate = (date) => {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('fr-FR')
}

export const formatTime = (date) => {
  if (!date) return '--:--'
  return new Date(date).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
}

export const formatDuration = (departureAt, arrivalAt) => {
  if (!departureAt || !arrivalAt) return '—'
  const minutes = Math.round((new Date(arrivalAt) - new Date(departureAt)) / 60000)
  if (minutes <= 0) return '—'
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return `${hours}h${mins > 0 ? String(mins).padStart(2, '0') : ''}`
}

export const formatRelativeDays = (date) => {
  if (!date) return '—'
  const days = Math.ceil((new Date(date) - new Date()) / (1000 * 60 * 60 * 24))
  if (days < 0) return 'Passé'
  if (days === 0) return "Aujourd'hui"
  if (days === 1) return 'Demain'
  return `Dans ${days} jours`
}

export const referenceOf = (reservation) =>
  reservation?.reference || `SMF-${String(reservation?._id || '').slice(-6).toUpperCase()}`

export const RESERVATION_STATUS = {
  pending: { label: 'En attente', variant: 'warning' },
  confirmed: { label: 'Confirmé', variant: 'success' },
  cancelled: { label: 'Annulé', variant: 'danger' },
}

export const VOL_STATUS = {
  scheduled: { label: 'Programmé', variant: 'info' },
  delayed: { label: 'Retardé', variant: 'warning' },
  cancelled: { label: 'Annulé', variant: 'danger' },
}

export const initialsOf = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U'
