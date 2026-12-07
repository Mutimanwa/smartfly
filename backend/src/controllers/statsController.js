import User from '../models/User.js'
import Reservation from '../models/Reservation.js'
import Sejour from '../models/Sejour.js'
import Vol from '../models/Vol.js'

const MONTHS_FR = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc']

const startOfMonth = (date, offset = 0) =>
  new Date(date.getFullYear(), date.getMonth() + offset, 1)

const formatTrend = (current, previous) => {
  if (!previous) return current > 0 ? { value: '+100%', direction: 'up' } : { value: '—', direction: 'none' }
  const delta = Math.round(((current - previous) / previous) * 100)
  if (delta === 0) return { value: 'stable', direction: 'none' }
  return { value: `${delta > 0 ? '+' : ''}${delta}%`, direction: delta > 0 ? 'up' : 'down' }
}

const eur = (value) =>
  `${Number(value || 0).toLocaleString('fr-FR', { maximumFractionDigits: 0 })} €`

// Série mensuelle de chiffre d'affaires (vols vs séjours) sur les 6 derniers mois
const buildMonthlyRevenue = async (months = 6) => {
  const now = new Date()
  const from = startOfMonth(now, -(months - 1))
  const reservations = await Reservation.find({
    createdAt: { $gte: from },
    status: { $ne: 'cancelled' },
  }).lean()

  const labels = []
  const vols = []
  const sejours = []
  for (let i = 0; i < months; i += 1) {
    const monthDate = startOfMonth(now, -(months - 1) + i)
    labels.push(MONTHS_FR[monthDate.getMonth()])
    const inMonth = reservations.filter((r) => {
      const d = new Date(r.createdAt)
      return d.getFullYear() === monthDate.getFullYear() && d.getMonth() === monthDate.getMonth()
    })
    vols.push(
      inMonth.filter((r) => r.vol).reduce((sum, r) => sum + (r.total || 0), 0)
    )
    sejours.push(
      inMonth.filter((r) => r.sejour).reduce((sum, r) => sum + (r.total || 0), 0)
    )
  }
  return { labels, vols, sejours }
}

/**
 * Statistiques du dashboard administrateur (données 100% calculées en base).
 */
export const getAdminStats = async (req, res, next) => {
  try {
    const now = new Date()
    const currentMonthStart = startOfMonth(now, 0)
    const previousMonthStart = startOfMonth(now, -1)

    const [allReservations, currentMonth, previousMonth] = await Promise.all([
      Reservation.find({ status: { $ne: 'cancelled' } }).lean(),
      Reservation.find({
        createdAt: { $gte: currentMonthStart },
        status: { $ne: 'cancelled' },
      }).lean(),
      Reservation.find({
        createdAt: { $gte: previousMonthStart, $lt: currentMonthStart },
        status: { $ne: 'cancelled' },
      }).lean(),
    ])

    const totalRevenue = allReservations.reduce((sum, r) => sum + (r.total || 0), 0)
    const currentRevenue = currentMonth.reduce((sum, r) => sum + (r.total || 0), 0)
    const previousRevenue = previousMonth.reduce((sum, r) => sum + (r.total || 0), 0)
    const revenueTrend = formatTrend(currentRevenue, previousRevenue)

    const activeReservations = await Reservation.countDocuments({
      status: { $in: ['pending', 'confirmed'] },
    })
    const pendingReservations = await Reservation.countDocuments({ status: 'pending' })

    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
    const sixtyDaysAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000)
    const [newClients, previousNewClients] = await Promise.all([
      User.countDocuments({ role: 'client', createdAt: { $gte: thirtyDaysAgo } }),
      User.countDocuments({
        role: 'client',
        createdAt: { $gte: sixtyDaysAgo, $lt: thirtyDaysAgo },
      }),
    ])
    const clientsTrend = formatTrend(newClients, previousNewClients)

    const [totalSejours, availableSejours] = await Promise.all([
      Sejour.countDocuments(),
      Sejour.countDocuments({ available: true }),
    ])
    const occupancyRate =
      totalSejours > 0 ? Math.round(((totalSejours - availableSejours) / totalSejours) * 100) : 0

    const latest = await Reservation.find()
      .sort({ createdAt: -1 })
      .limit(6)
      .populate('user', 'name')
      .populate('sejour', 'title location')
      .populate('vol', 'flightNumber destination departureCity')
      .lean()

    const latestReservations = latest.map((r) => ({
      _id: r._id,
      reference: r.reference || `SMF-${String(r._id).slice(-6).toUpperCase()}`,
      client: r.user?.name || 'Client supprimé',
      type: r.sejour ? 'sejour' : 'vol',
      destination: r.sejour?.title || r.vol?.destination || '—',
      amount: r.total || 0,
      status: r.status,
      createdAt: r.createdAt,
    }))

    const upcomingFlights = await Vol.find({ departureAt: { $gte: now } })
      .sort({ departureAt: 1 })
      .limit(4)
      .lean()

    res.json({
      kpis: [
        {
          title: "Chiffre d'affaires",
          value: eur(totalRevenue),
          trend: revenueTrend.value,
          trendDirection: revenueTrend.direction,
          iconKey: 'Wallet',
          iconBg: 'bg-indigo-50 text-indigo-600',
        },
        {
          title: 'Réservations actives',
          value: String(activeReservations),
          trend: `${pendingReservations} en attente`,
          trendDirection: 'none',
          iconKey: 'ClipboardList',
          iconBg: 'bg-emerald-50 text-emerald-600',
        },
        {
          title: 'Nouveaux clients (30j)',
          value: String(newClients),
          trend: clientsTrend.value,
          trendDirection: clientsTrend.direction,
          iconKey: 'Users',
          iconBg: 'bg-amber-50 text-amber-600',
        },
        {
          title: "Taux d'occupation",
          value: `${occupancyRate}%`,
          trend: `${totalSejours - availableSejours} séjour(s) complet(s)`,
          trendDirection: 'none',
          iconKey: 'BedDouble',
          iconBg: 'bg-rose-50 text-rose-600',
        },
      ],
      monthlyRevenue: await buildMonthlyRevenue(),
      latestReservations,
      upcomingFlights,
    })
  } catch (err) {
    next(err)
  }
}

/**
 * Statistiques financières consolidées + liste des transactions.
 */
export const getFinancials = async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name email')
      .populate('vol', 'flightNumber airline destination departureCity')
      .populate('sejour', 'title location')
      .lean()

    const confirmed = reservations.filter((r) => r.status === 'confirmed')
    const pending = reservations.filter((r) => r.status === 'pending')
    const cancelled = reservations.filter((r) => r.status === 'cancelled')

    const totalRevenue = confirmed.reduce((sum, r) => sum + (r.total || 0), 0)
    const pendingRevenue = pending.reduce((sum, r) => sum + (r.total || 0), 0)
    const lostRevenue = cancelled.reduce((sum, r) => sum + (r.total || 0), 0)

    const transactions = reservations.map((r) => ({
      _id: r._id,
      reference: r.reference || `SMF-${String(r._id).slice(-6).toUpperCase()}`,
      amount: r.total || 0,
      date: r.createdAt,
      status: r.status,
      client: r.user?.name || 'Client supprimé',
      email: r.user?.email || '—',
      type: r.sejour ? 'sejour' : 'vol',
      details: r.sejour?.title || r.vol?.flightNumber || '—',
    }))

    res.json({
      kpis: [
        {
          title: "Chiffre d'affaires",
          value: eur(totalRevenue),
          description: 'Réservations confirmées',
          iconKey: 'Wallet',
          iconBg: 'bg-indigo-50 text-indigo-600',
        },
        {
          title: 'En attente de paiement',
          value: eur(pendingRevenue),
          description: 'Flux potentiels',
          iconKey: 'Clock',
          iconBg: 'bg-amber-50 text-amber-600',
        },
        {
          title: "Volume d'annulations",
          value: eur(lostRevenue),
          description: 'Pertes enregistrées',
          iconKey: 'TrendingDown',
          iconBg: 'bg-rose-50 text-rose-600',
        },
        {
          title: 'Transactions totales',
          value: String(reservations.length),
          description: 'Vols et séjours confondus',
          iconKey: 'Receipt',
          iconBg: 'bg-emerald-50 text-emerald-600',
        },
      ],
      transactions,
      monthlyChart: await buildMonthlyRevenue(),
    })
  } catch (err) {
    next(err)
  }
}

export default { getAdminStats, getFinancials }
