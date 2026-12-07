import Reservation, { RESERVATION_STATUSES } from '../models/Reservation.js'
import Vol from '../models/Vol.js'
import Sejour from '../models/Sejour.js'
import { buildReference, computeTotal } from '../utils/pricing.js'
import { ownerIdOf, canAccessOwnedDocument } from '../utils/ownership.js'

const canAccess = (reservation, user) => canAccessOwnedDocument(reservation, user)

// Client : créer une réservation liée soit à un vol, soit à un séjour.
// Le total et le statut sont toujours calculés/imposés côté serveur.
export const createReservation = async (req, res, next) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ message: 'Authentification requise' })

    const { volId, sejourId, travelers, options = {}, passengers = [] } = req.body || {}

    const hasVol = Boolean(volId)
    const hasSejour = Boolean(sejourId)
    if (hasVol === hasSejour) {
      return res.status(400).json({ message: 'Fournissez exactement un vol ou un séjour' })
    }

    const safeTravelers = Math.max(1, Math.min(Number(travelers) || 1, 9))
    const safeOptions = {
      baggage: Boolean(options.baggage),
      insurance: Boolean(options.insurance),
    }

    let price = 0
    let vol
    let sejour

    if (hasVol) {
      vol = await Vol.findById(volId)
      if (!vol) return res.status(404).json({ message: 'Vol introuvable' })
      price = vol.price
    } else {
      sejour = await Sejour.findById(sejourId)
      if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
      if (sejour.available !== true) {
        return res.status(400).json({ message: "Ce séjour n'est plus disponible" })
      }
      price = sejour.price
    }

    const total = computeTotal({ price, travelers: safeTravelers, options: safeOptions })

    const reservation = await Reservation.create({
      user: userId,
      vol: vol?._id,
      sejour: sejour?._id,
      travelers: safeTravelers,
      options: safeOptions,
      passengers: passengers.slice(0, 9).map((p) => ({
        firstName: p.firstName,
        lastName: p.lastName,
        email: p.email,
      })),
      total,
      status: 'pending',
    })

    reservation.reference = buildReference(reservation._id)
    await reservation.save()

    const populated = await Reservation.findById(reservation._id)
      .populate('vol')
      .populate('sejour')

    res.status(201).json(populated)
  } catch (err) {
    next(err)
  }
}

// Client : lister ses réservations
export const listMyReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate('vol')
      .populate('sejour')
    res.json(reservations)
  } catch (err) {
    next(err)
  }
}

// Admin : lister toutes les réservations
export const listAllReservations = async (req, res, next) => {
  try {
    const filter = {}
    if (req.query.status) filter.status = req.query.status
    const reservations = await Reservation.find(filter)
      .sort({ createdAt: -1 })
      .populate('user', 'name email role')
      .populate('vol')
      .populate('sejour')
    res.json(reservations)
  } catch (err) {
    next(err)
  }
}

// Admin : mettre à jour le statut
export const updateReservationStatus = async (req, res, next) => {
  try {
    const { status } = req.body || {}
    if (!status) return res.status(400).json({ message: 'Le statut est requis' })
    if (!RESERVATION_STATUSES.includes(status)) {
      return res.status(400).json({ message: 'Statut de réservation invalide' })
    }
    const reservation = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
    res.json(reservation)
  } catch (err) {
    next(err)
  }
}

// Client (sa réservation) ou admin
export const getReservationById = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('vol')
      .populate('sejour')
      .populate('user', 'name email')
    if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
    if (!canAccess(reservation, req.user)) {
      return res.status(403).json({ message: 'Accès refusé à cette réservation' })
    }
    res.json(reservation)
  } catch (err) {
    next(err)
  }
}

// Client : annuler sa propre réservation
export const cancelMyReservation = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
    if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
    if (ownerIdOf(reservation.user) !== String(req.user.id)) {
      return res.status(403).json({ message: 'Accès refusé à cette réservation' })
    }
    if (reservation.status === 'cancelled') {
      return res.status(400).json({ message: 'Cette réservation est déjà annulée' })
    }
    reservation.status = 'cancelled'
    await reservation.save()
    res.json(reservation)
  } catch (err) {
    next(err)
  }
}

export default {
  createReservation,
  listMyReservations,
  listAllReservations,
  updateReservationStatus,
  getReservationById,
  cancelMyReservation,
}
