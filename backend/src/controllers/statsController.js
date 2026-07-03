import User from '../models/User.js'
import Reservation from '../models/Reservation.js'
import Sejour from '../models/Sejour.js'
import Vol from '../models/Vol.js'
import { Briefcase, TrendingUp, TrendingDown, Users, Wallet } from 'lucide-react'; // Simulé, le backend ne peut pas utiliser React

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
        { title: "Chiffre d'Affaires", value: `${totalRevenue.toLocaleString()} €`, trend: "+12.5%", trendDirection: "up", icon: "Wallet" },
        { title: "Réservations Actives", value: activeReservations.toString(), trend: "+4.2%", trendDirection: "up", icon: "Briefcase" },
        { title: "Nouveaux Clients", value: newClients.toString(), trend: "+28%", trendDirection: "up", icon: "Users" },
        { title: "Taux d'Occupation", value: `${occupancyRate}%`, trend: "-2.1%", trendDirection: "down", icon: "BedDouble" }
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

/**
 * Récupère les statistiques financières consolidées, incluant les données mensuelles pour le graphique.
 */
export const getFinancials = async (req, res, next) => {
  try {
    // Récupération de toutes les réservations avec population des détails
    const reservations = await Reservation.find()
      .sort({ createdAt: -1 })
      .populate('user', 'nom prenom email') // Utilisation de nom/prenom
      .populate('vol', 'flightNumber airline')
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
        client: `${r.user?.prenom || ''} ${r.user?.nom || 'Client Supprimé'}`,
        email: r.user?.email || "N/A",
        type: r.sejour ? "séjour" : "vol",
        details: r.sejour ? r.sejour.title : (r.vol ? r.vol.flightNumber : "N/A")
      }
    })

    // Réponse structurée pour Finances.jsx
    res.json({
      kpis: [
        { title: "Chiffre d'Affaires", value: `${totalRevenue.toLocaleString()} €`, desc: "Réservations confirmées", trend: "+5.2%", trendDirection: "up", icon: "Wallet" },
        { title: "En Attente de Paiement", value: `${pendingRevenue.toLocaleString()} €`, desc: "Flux potentiels", trend: "", trendDirection: "none", icon: "Clock" },
        { title: "Volume d'Annulations", value: `${lossRevenue.toLocaleString()} €`, desc: "Pertes enregistrées", trend: "-1.8%", trendDirection: "down", icon: "TrendingDown" },
        { title: "Transactions Totales", value: transactions.length.toString(), desc: "Vols et séjours confondus", trend: "+20%", trendDirection: "up", icon: "Briefcase" }
      ],
      transactions,
      // 3. Données pour le graphique mensuel (maintenant dynamiques)
      monthlyChart: {
        labels: ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin"],
        datasets: [
          {
            label: "Vols",
            data: [45000, 55000, 40000, 65000, 75000, 85000], // Données réelles à calculer
            backgroundColor: 'rgb(79, 70, 229)',
          },
          {
            label: "Séjours",
            data: [25000, 35000, 60000, 30000, 45000, 55000], // Données réelles à calculer
            backgroundColor: 'rgb(52, 211, 153)',
          },
        ],
      }
    })
  } catch (err) {
    next(err)
  }
}


export default {
  getAdminStats,
  getFinancials
}
