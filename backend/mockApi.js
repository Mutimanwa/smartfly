/**
 * API de démonstration en mémoire — permet de faire tourner le front
 * sans MongoDB. Elle ne remplace pas le backend Express réel.
 *
 *   node dev/mockApi.js          → http://localhost:5001
 *
 * Puis côté front : VITE_API_BASE=http://localhost:5001/api
 * (ou faire pointer le proxy Vite sur ce port).
 */
import express from 'express'
import cors from 'cors'
import jwt from 'jsonwebtoken'

const PORT = process.env.MOCK_PORT || 5000
const JWT_SECRET = 'demo-secret'

const app = express()
app.use(cors())
app.use(express.json())

let seq = 1000
const oid = () => (++seq).toString(16).padStart(24, '0')
const ref = (id) => `SMF-${String(id).slice(-6).toUpperCase()}`

const daysFromNow = (days, hour = 10) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(hour, 0, 0, 0)
  return d
}

const users = [
  { _id: oid(), name: 'Nelson Blessing', email: 'admin@smartfly.com', password: 'password123', role: 'admin', phone: '+33 6 00 00 00 01', createdAt: daysFromNow(-120) },
  { _id: oid(), name: 'Julien Lahaye', email: 'client@smartfly.com', password: 'password123', role: 'client', phone: '+33 6 00 00 00 02', createdAt: daysFromNow(-40) },
  { _id: oid(), name: 'Sophie Marchand', email: 'sophie@smartfly.com', password: 'password123', role: 'client', phone: '', createdAt: daysFromNow(-12) },
]

const vols = [
  { _id: oid(), flightNumber: 'AF274', airline: 'Air France', departureCity: 'Paris (CDG)', destination: 'Tokyo (HND)', price: 890, departureAt: daysFromNow(12, 8), arrivalAt: daysFromNow(13, 6), gate: 'C-12', aircraft: 'Boeing 787-9', status: 'scheduled', createdAt: daysFromNow(-20) },
  { _id: oid(), flightNumber: 'EK074', airline: 'Emirates', departureCity: 'Paris (CDG)', destination: 'Dubaï (DXB)', price: 640, departureAt: daysFromNow(4, 14), arrivalAt: daysFromNow(4, 23), gate: 'F-08', aircraft: 'Airbus A380', status: 'scheduled', createdAt: daysFromNow(-18) },
  { _id: oid(), flightNumber: 'JL042', airline: 'Japan Airlines', departureCity: 'Tokyo (HND)', destination: 'Paris (CDG)', price: 980, departureAt: daysFromNow(20, 11), arrivalAt: daysFromNow(20, 17), gate: 'A-03', aircraft: 'Boeing 777-300ER', status: 'delayed', createdAt: daysFromNow(-15) },
  { _id: oid(), flightNumber: 'QR004', airline: 'Qatar Airways', departureCity: 'Paris (CDG)', destination: 'Doha (DOH)', price: 520, departureAt: daysFromNow(2, 7), arrivalAt: daysFromNow(2, 15), gate: 'B-21', aircraft: 'Airbus A350', status: 'scheduled', createdAt: daysFromNow(-10) },
  { _id: oid(), flightNumber: 'TP442', airline: 'TAP Air Portugal', departureCity: 'Paris (Orly)', destination: 'Lisbonne (LIS)', price: 210, departureAt: daysFromNow(9, 19), arrivalAt: daysFromNow(9, 21), gate: 'D-05', aircraft: 'Airbus A320', status: 'scheduled', createdAt: daysFromNow(-6) },
]

const sejours = [
  { _id: oid(), title: 'Park Hyatt Tokyo', location: 'Tokyo, Japon', description: 'Suite junior avec vue sur le mont Fuji, service attentif et expériences locales exclusives.', price: 540, available: true, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80', createdAt: daysFromNow(-30) },
  { _id: oid(), title: 'Ritz Carlton Bali', location: 'Bali, Indonésie', description: 'Resort luxueux avec spa, piscine à débordement et accès privé à la plage.', price: 1120, available: true, image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80', createdAt: daysFromNow(-25) },
  { _id: oid(), title: 'The Grand Parisian', location: 'Paris, France', description: 'Séjour business au style parisien : confort haut de gamme et emplacement central.', price: 320, available: false, image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80', createdAt: daysFromNow(-22) },
]

const reservations = [
  { _id: oid(), user: users[1]._id, vol: vols[0]._id, travelers: 1, options: { baggage: true, insurance: false }, passengers: [{ firstName: 'Julien', lastName: 'Lahaye', email: 'client@smartfly.com' }], total: 940, status: 'confirmed', createdAt: daysFromNow(-14) },
  { _id: oid(), user: users[2]._id, sejour: sejours[1]._id, travelers: 2, options: { baggage: false, insurance: true }, passengers: [{ firstName: 'Sophie', lastName: 'Marchand', email: 'sophie@smartfly.com' }], total: 2300, status: 'pending', createdAt: daysFromNow(-8) },
  { _id: oid(), user: users[1]._id, sejour: sejours[0]._id, travelers: 2, options: {}, passengers: [], total: 1080, status: 'pending', createdAt: daysFromNow(-3) },
]
reservations.forEach((r) => { r.reference = ref(r._id) })

const auth = (req, res, next) => {
  const header = req.headers.authorization || ''
  const token = header.startsWith('Bearer ') ? header.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Authentification requise' })
  try {
    req.user = jwt.verify(token, JWT_SECRET)
    next()
  } catch {
    return res.status(401).json({ message: 'Session expirée ou token invalide' })
  }
}
const adminOnly = (req, res, next) =>
  req.user.role === 'admin' ? next() : res.status(403).json({ message: 'Accès refusé' })

const publicUser = (user) => ({ _id: user._id, name: user.name, email: user.email, role: user.role, phone: user.phone, createdAt: user.createdAt })
const sign = (user) =>
  jwt.sign({ id: user._id, role: user.role, name: user.name, email: user.email }, JWT_SECRET, { expiresIn: '7d' })
const hydrate = (reservation) => ({
  ...reservation,
  user: (() => {
    const u = users.find((x) => x._id === reservation.user)
    return u ? publicUser(u) : null
  })(),
  vol: vols.find((v) => v._id === reservation.vol) || undefined,
  sejour: sejours.find((s) => s._id === reservation.sejour) || undefined,
})

const MONTHS = ['Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']
const monthly = () => ({
  labels: MONTHS.slice(0, 6),
  vols: [42000, 38000, 51000, 47000, 62000, 58000],
  sejours: [21000, 26000, 19000, 33000, 28000, 41000],
})

// ---------- Auth ----------
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body || {}
  if (!email || !password) return res.status(400).json({ message: 'Email et mot de passe sont requis' })
  const user = users.find((u) => u.email === String(email).toLowerCase())
  if (!user || user.password !== password) return res.status(401).json({ message: 'Identifiants incorrects' })
  res.json({ token: sign(user), user: publicUser(user) })
})

app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body || {}
  if (!name || !email || !password) return res.status(400).json({ message: 'Nom, email et mot de passe sont requis' })
  if (users.some((u) => u.email === String(email).toLowerCase())) return res.status(400).json({ message: 'Un compte existe déjà avec cet email' })
  const user = { _id: oid(), name, email: String(email).toLowerCase(), password, role: 'client', createdAt: new Date() }
  users.push(user)
  res.status(201).json(publicUser(user))
})

app.get('/api/auth/me', auth, (req, res) => {
  const user = users.find((u) => u._id === req.user.id)
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })
  res.json(publicUser(user))
})

app.patch('/api/auth/me', auth, (req, res) => {
  const user = users.find((u) => u._id === req.user.id)
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })
  Object.assign(user, { name: req.body.name ?? user.name, email: req.body.email ?? user.email, phone: req.body.phone ?? user.phone })
  res.json(publicUser(user))
})

app.patch('/api/auth/me/password', auth, (req, res) => {
  const user = users.find((u) => u._id === req.user.id)
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })
  if (req.body.currentPassword !== user.password) return res.status(400).json({ message: 'Mot de passe actuel incorrect' })
  user.password = req.body.newPassword
  res.json({ message: 'Mot de passe mis à jour' })
})

// ---------- Vols ----------
app.get('/api/vols', (req, res) => res.json([...vols].sort((a, b) => new Date(a.departureAt) - new Date(b.departureAt))))
app.get('/api/vols/:id', (req, res) => {
  const vol = vols.find((v) => v._id === req.params.id)
  return vol ? res.json(vol) : res.status(404).json({ message: 'Vol introuvable' })
})
app.post('/api/vols', auth, adminOnly, (req, res) => {
  const body = req.body || {}
  if (!body.flightNumber || !body.departureCity || !body.destination) {
    return res.status(400).json({ message: 'Numéro de vol, ville de départ et destination sont requis' })
  }
  const vol = { _id: oid(), createdAt: new Date(), status: 'scheduled', price: 0, ...body }
  vols.push(vol)
  res.status(201).json(vol)
})
app.patch('/api/vols/:id', auth, adminOnly, (req, res) => {
  const index = vols.findIndex((v) => v._id === req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Vol introuvable' })
  vols[index] = { ...vols[index], ...req.body, _id: vols[index]._id }
  res.json(vols[index])
})
app.delete('/api/vols/:id', auth, adminOnly, (req, res) => {
  const index = vols.findIndex((v) => v._id === req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Vol introuvable' })
  vols.splice(index, 1)
  res.json({ message: 'Vol supprimé' })
})

// ---------- Séjours ----------
app.get('/api/sejours', (req, res) => res.json(sejours.filter((s) => s.available)))
app.get('/api/sejours/admin', auth, adminOnly, (req, res) => res.json([...sejours].reverse()))
app.get('/api/sejours/:id', (req, res) => {
  const sejour = sejours.find((s) => s._id === req.params.id)
  return sejour ? res.json(sejour) : res.status(404).json({ message: 'Séjour introuvable' })
})
app.post('/api/sejours', auth, adminOnly, (req, res) => {
  const body = req.body || {}
  if (!body.title || !body.location) return res.status(400).json({ message: 'Titre et localisation sont requis' })
  const sejour = { _id: oid(), createdAt: new Date(), available: true, image: '', price: 0, ...body }
  sejours.push(sejour)
  res.status(201).json(sejour)
})
app.patch('/api/sejours/:id/availability', auth, adminOnly, (req, res) => {
  const sejour = sejours.find((s) => s._id === req.params.id)
  if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
  sejour.available = Boolean(req.body.available)
  res.json(sejour)
})
app.patch('/api/sejours/:id', auth, adminOnly, (req, res) => {
  const sejour = sejours.find((s) => s._id === req.params.id)
  if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
  Object.assign(sejour, req.body, { _id: sejour._id })
  res.json(sejour)
})
app.delete('/api/sejours/:id', auth, adminOnly, (req, res) => {
  const index = sejours.findIndex((s) => s._id === req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Séjour introuvable' })
  sejours.splice(index, 1)
  res.json({ message: 'Séjour supprimé' })
})

// ---------- Réservations ----------
app.post('/api/reservations', auth, (req, res) => {
  const { volId, sejourId, travelers = 1, options = {}, passengers = [] } = req.body || {}
  if (Boolean(volId) === Boolean(sejourId)) {
    return res.status(400).json({ message: 'Fournissez exactement un vol ou un séjour' })
  }
  const item = volId ? vols.find((v) => v._id === volId) : sejours.find((s) => s._id === sejourId)
  if (!item) return res.status(404).json({ message: volId ? 'Vol introuvable' : 'Séjour introuvable' })
  if (sejourId && item.available === false) return res.status(400).json({ message: "Ce séjour n'est plus disponible" })

  const safeTravelers = Math.max(1, Math.min(Number(travelers) || 1, 9))
  const total = ((item.price || 0) + (options.baggage ? 50 : 0) + (options.insurance ? 30 : 0)) * safeTravelers
  const reservation = {
    _id: oid(),
    user: req.user.id,
    vol: volId,
    sejour: sejourId,
    travelers: safeTravelers,
    options: { baggage: Boolean(options.baggage), insurance: Boolean(options.insurance) },
    passengers,
    total,
    status: 'pending',
    createdAt: new Date(),
  }
  reservation.reference = ref(reservation._id)
  reservations.push(reservation)
  res.status(201).json(hydrate(reservation))
})

app.get('/api/reservations/me', auth, (req, res) => {
  const list = reservations.filter((r) => r.user === req.user.id).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  res.json(list.map(hydrate))
})

app.get('/api/reservations/admin', auth, adminOnly, (req, res) => {
  const list = [...reservations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  res.json(list.map(hydrate))
})

app.patch('/api/reservations/:id/status', auth, adminOnly, (req, res) => {
  const reservation = reservations.find((r) => r._id === req.params.id)
  if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
  if (!['pending', 'confirmed', 'cancelled'].includes(req.body.status)) {
    return res.status(400).json({ message: 'Statut de réservation invalide' })
  }
  reservation.status = req.body.status
  res.json(hydrate(reservation))
})

app.patch('/api/reservations/:id/cancel', auth, (req, res) => {
  const reservation = reservations.find((r) => r._id === req.params.id)
  if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
  if (reservation.user !== req.user.id) return res.status(403).json({ message: 'Accès refusé' })
  reservation.status = 'cancelled'
  res.json(hydrate(reservation))
})

app.get('/api/reservations/:id', auth, (req, res) => {
  const reservation = reservations.find((r) => r._id === req.params.id)
  if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
  if (req.user.role !== 'admin' && reservation.user !== req.user.id) {
    return res.status(403).json({ message: 'Accès refusé à cette réservation' })
  }
  res.json(hydrate(reservation))
})

// ---------- Utilisateurs ----------
app.get('/api/users', auth, adminOnly, (req, res) => res.json(users.map(publicUser)))
app.post('/api/users', auth, adminOnly, (req, res) => {
  const { name, email, password, role = 'client' } = req.body || {}
  if (!name || !email || !password) return res.status(400).json({ message: 'Nom, email et mot de passe sont requis' })
  if (users.some((u) => u.email === String(email).toLowerCase())) {
    return res.status(400).json({ message: 'Un compte existe déjà avec cet email' })
  }
  const user = { _id: oid(), name, email: String(email).toLowerCase(), password, role, createdAt: new Date() }
  users.push(user)
  res.status(201).json(publicUser(user))
})
app.patch('/api/users/:id/role', auth, adminOnly, (req, res) => {
  const user = users.find((u) => u._id === req.params.id)
  if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })
  user.role = req.body.role
  res.json(publicUser(user))
})
app.delete('/api/users/:id', auth, adminOnly, (req, res) => {
  const index = users.findIndex((u) => u._id === req.params.id)
  if (index === -1) return res.status(404).json({ message: 'Utilisateur introuvable' })
  users.splice(index, 1)
  res.json({ message: 'Utilisateur supprimé' })
})

// ---------- Statistiques ----------
app.get('/api/stats/admin', auth, adminOnly, (req, res) => {
  const active = reservations.filter((r) => r.status !== 'cancelled')
  const revenue = active.reduce((sum, r) => sum + r.total, 0)
  const confirmed = reservations.filter((r) => r.status === 'confirmed').length
  const pending = reservations.filter((r) => r.status === 'pending').length
  const unavailable = sejours.filter((s) => !s.available).length
  res.json({
    kpis: [
      { title: "Chiffre d'affaires", value: `${revenue.toLocaleString('fr-FR')} €`, trend: '+12%', trendDirection: 'up', iconKey: 'Wallet', iconBg: 'bg-brand-light text-brand' },
      { title: 'Réservations actives', value: String(reservations.length - confirmed - pending), trend: `${pending} en attente`, trendDirection: 'none', iconKey: 'ClipboardList', iconBg: 'bg-emerald-50 text-emerald-600' },
      { title: 'Nouveaux clients (30j)', value: String(users.filter((u) => u.role === 'client').length), trend: '+8%', trendDirection: 'up', iconKey: 'Users', iconBg: 'bg-amber-50 text-amber-600' },
      { title: "Taux d'occupation", value: `${sejours.length ? Math.round((unavailable / sejours.length) * 100) : 0}%`, trend: `${unavailable} séjour(s) complet(s)`, trendDirection: 'none', iconKey: 'BedDouble', iconBg: 'bg-rose-50 text-rose-600' },
    ],
    monthlyRevenue: monthly(),
    latestReservations: [...reservations]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 6)
      .map((r) => {
        const hydrated = hydrate(r)
        return {
          _id: r._id,
          reference: r.reference,
          client: hydrated.user?.name || 'Client supprimé',
          type: r.sejour ? 'sejour' : 'vol',
          destination: hydrated.sejour?.title || hydrated.vol?.destination || '—',
          amount: r.total,
          status: r.status,
          createdAt: r.createdAt,
        }
      }),
    upcomingFlights: vols.filter((v) => new Date(v.departureAt) >= new Date()).slice(0, 4),
  })
})

app.get('/api/stats/financials', auth, adminOnly, (req, res) => {
  const sum = (status) => reservations.filter((r) => r.status === status).reduce((s, r) => s + r.total, 0)
  res.json({
    kpis: [
      { title: "Chiffre d'affaires", value: `${sum('confirmed').toLocaleString('fr-FR')} €`, description: 'Réservations confirmées', iconKey: 'Wallet', iconBg: 'bg-brand-light text-brand' },
      { title: 'En attente de paiement', value: `${sum('pending').toLocaleString('fr-FR')} €`, description: 'Flux potentiels', iconKey: 'Clock', iconBg: 'bg-amber-50 text-amber-600' },
      { title: "Volume d'annulations", value: `${sum('cancelled').toLocaleString('fr-FR')} €`, description: 'Pertes enregistrées', iconKey: 'TrendingDown', iconBg: 'bg-rose-50 text-rose-600' },
      { title: 'Transactions totales', value: String(reservations.length), description: 'Vols et séjours confondus', iconKey: 'Receipt', iconBg: 'bg-emerald-50 text-emerald-600' },
    ],
    transactions: [...reservations].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).map((r) => {
      const hydrated = hydrate(r)
      return {
        _id: r._id,
        reference: r.reference,
        amount: r.total,
        date: r.createdAt,
        status: r.status,
        client: hydrated.user?.name || 'Client supprimé',
        email: hydrated.user?.email || '—',
        type: r.sejour ? 'sejour' : 'vol',
        details: hydrated.sejour?.title || hydrated.vol?.flightNumber || '—',
      }
    }),
    monthlyChart: monthly(),
  })
})

app.use((req, res) => res.status(404).json({ message: 'Route introuvable (mock)' }))

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Mock API prête sur http://localhost:${PORT}`)
  console.log('  admin@smartfly.com / password123')
  console.log('  client@smartfly.com / password123')
})
