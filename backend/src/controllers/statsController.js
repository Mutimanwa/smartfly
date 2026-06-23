import User from '../models/User.js'
import Reservation from '../models/Reservation.js'
import Sejour from '../models/Sejour.js'
import Vol from '../models/Vol.js'

/**
 * Récupère les statistiques pour le dashboard administrateur
 */
export const getAdminStats = async (req, res, next) => {
    try {
        // 1. Chiffre d'affaires total (réservations payées ou confirmées)
        const reservations = await Reservation.find({ status: { $ne: 'cancelled' } })
        const totalRevenue = reservations.reduce((sum, res) => sum + (res.total || 0), 0)

        // 2. Nombre de réservations actives
        const activeReservations = await Reservation.countDocuments({ status: { $in: ['pending', 'confirmed'] } })

        // 3. Nombre de nouveaux clients (inscrits les 30 derniers jours)
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        const newClients = await User.countDocuments({ role: 'client', createdAt: { $gte: thirtyDaysAgo } })

        // 4. Taux d'occupation (simulation simple : séjours disponibles vs total)
        const totalSejours = await Sejour.countDocuments()
        const availableSejours = await Sejour.countDocuments({ available: true })
        const occupancyRate = totalSejours > 0 ? Math.round(((totalSejours - availableSejours) / totalSejours) * 100) : 0

        // 5. Dernières réservations (pour le tableau du dashboard)
        const latestReservations = await Reservation.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('user', 'name')
            .populate('sejour', 'title')
            .populate('vol', 'flightNumber destination')

        res.json({
            kpis: [
                { title: "Chiffre d'Affaires", value: `${totalRevenue.toLocaleString()} €`, trend: "+12.5% ↗", trendColor: "text-emerald-500", icon: "💶", iconBg: "bg-indigo-50 text-indigo-600" },
                { title: "Réservations Actives", value: activeReservations.toString(), trend: "+4.2% ↗", trendColor: "text-emerald-500", icon: "📅", iconBg: "bg-emerald-50 text-emerald-600" },
                { title: "Nouveaux Clients", value: newClients.toString(), trend: "+28% ↗", trendColor: "text-rose-500", icon: "👥", iconBg: "bg-rose-50 text-rose-600" },
                { title: "Taux d'Occupation", value: `${occupancyRate}%`, trend: "-2.1% ↘", trendColor: "text-slate-500", icon: "🛏️", iconBg: "bg-slate-50 text-slate-600" }
            ],
            latestReservations: latestReservations.map(r => ({
                client: r.user?.name || "Client supprimé",
                type: r.sejour ? "SÉJOUR" : "VOL",
                typeIcon: r.sejour ? "🛏️" : "✈️",
                typeColor: r.sejour ? "bg-rose-50 text-rose-600" : "bg-indigo-50 text-indigo-600",
                dest: r.sejour?.title || r.vol?.destination || "—",
                montant: `${(r.total || 0).toLocaleString()} €`,
                statut: r.status.charAt(0).toUpperCase() + r.status.slice(1),
                statutColor: r.status === 'confirmed' ? "bg-emerald-50 text-emerald-600" : r.status === 'pending' ? "bg-blue-50 text-blue-600" : "bg-rose-50 text-rose-600"
            }))
        })
    } catch (err) {
        next(err)
    }
}

export const getFinancialStats = async (req, res, next) => {
  try {
    // Récupération de toutes les réservations avec population des détails
    const reservations = await Reservation.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name email')
      .populate('vol', 'flightNumber airline departureCity destination')
      .populate('sejour', 'title location')

    // 1. Calculs des indicateurs financiers globaux
    const totalRevenue = reservations
      .filter(r => r.status === 'confirmed')
      .reduce((sum, r) => sum + (r.total || 0), 0)

    const pendingRevenue = reservations
      .filter(r => r.status === 'pending')
      .reduce((sum, r) => sum + (r.total || 0), 0)

    const lossRevenue = reservations
      .filter(r => r.status === 'cancelled')
      .reduce((sum, r) => sum + (r.total || 0), 0)

    // 2. Formatage des transactions pour correspondre parfaitement au frontend
    const transactions = reservations.map(r => {
      // Traduction des statuts pour le rendu du composant
      let statusFr = 'En attente'
      if (r.status === 'confirmed') statusFr = 'Confirme'
      if (r.status === 'cancelled') statusFr = 'Annule'

      return {
        _id: r._id,
        amount: r.total || 0,
        date: r.createdAt,
        status: statusFr,
        client: r.user?.name || "Client supprimé",
        email: r.user?.email || "N/A",
        type: r.sejour ? "SÉJOUR" : "VOL",
        details: r.sejour ? r.sejour.title : (r.vol ? r.vol.flightNumber : "N/A")
      }
    })

    // Réponse structurée pour Finances.jsx
    res.json({
      kpis: [
        { title: "Chiffre d'Affaires", value: `${totalRevenue.toLocaleString()} €`, desc: "Réservations confirmées", color: "text-emerald-600", bg: "bg-emerald-50" },
        { title: "En Attente de Paiement", value: `${pendingRevenue.toLocaleString()} €`, desc: "Flux potentiels", color: "text-amber-600", bg: "bg-amber-50" },
        { title: "Volume d'Annulations", value: `${lossRevenue.toLocaleString()} €`, desc: "Pertes enregistrées", color: "text-rose-600", bg: "bg-rose-50" },
        { title: "Transactions Totales", value: transactions.length.toString(), desc: "Vols et séjours confondus", color: "text-indigo-600", bg: "bg-indigo-50" }
      ],
      transactions
    })
  } catch (err) {
    next(err)
  }
}

export default {
    getAdminStats,
    // getFinancialStats
}
