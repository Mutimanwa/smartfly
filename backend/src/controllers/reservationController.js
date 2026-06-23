import Reservation from '../models/Reservation.js'
import Vol from '../models/Vol.js'
import Sejour from '../models/Sejour.js'

// Client: créer une réservation liée soit à un vol, soit à un sejour
export const createReservation = async (req, res, next) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ message: 'Authentication required' })

    const { volId, sejourId, total, status } = req.body || {}

    const hasVol = !!volId
    const hasSejour = !!sejourId

    if (hasVol === hasSejour) {
      return res
        .status(400)
        .json({ message: 'Provide exactly one of volId or sejourId' })
    }

    // Ensure referenced docs exist
    let resolvedTotal = total
    if (hasVol) {
      const vol = await Vol.findById(volId)
      if (!vol) return res.status(404).json({ message: 'Vol not found' })
      // If total not given, derive from a naive rule (or keep undefined)
      if (resolvedTotal === undefined || resolvedTotal === null) resolvedTotal = 0
    }

    if (hasSejour) {
      const sejour = await Sejour.findById(sejourId)
      if (!sejour) return res.status(404).json({ message: 'Sejour not found' })
      if (sejour.available !== true) return res.status(400).json({ message: 'Sejour not available' })
      if (resolvedTotal === undefined || resolvedTotal === null) resolvedTotal = sejour.price ?? 0
    }

    const reservation = await Reservation.create({
      user: userId,
      vol: hasVol ? volId : undefined,
      sejour: hasSejour ? sejourId : undefined,
      total: resolvedTotal,
      status: status ?? 'pending'
    })

    res.status(201).json(reservation)
  } catch (err) {
    next(err)
  }
}

// Client: lister ses réservations
export const listMyReservations = async (req, res, next) => {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ message: 'Authentication required' })

    const reservations = await Reservation.find({ user: userId })
      .sort({ createdAt: -1 })
      .populate('vol')
      .populate('sejour')

    res.json(reservations)
  } catch (err) {
    next(err)
  }
}

// Admin: lister toutes les réservations
export const listAllReservations = async (req, res, next) => {
  try {
    const reservations = await Reservation.find()
      .sort({ createdAt: -1 })
      .populate('user', 'name email role')
      .populate('vol')
      .populate('sejour')

    res.json(reservations)
  } catch (err) {
    next(err)
  }
}

// Admin: mettre à jour status
export const updateReservationStatus = async (req, res, next) => {
  try {
    const { id } = req.params
    const { status } = req.body || {}

    if (!status) return res.status(400).json({ message: 'status is required' })

    const reservation = await Reservation.findById(id)
    if (!reservation) return res.status(404).json({ message: 'Reservation not found' })

    reservation.status = status
    await reservation.save()

    res.json(reservation)
  } catch (err) {
    next(err)
  }
}

export const getReservationById = async (req, res, next) => {
  try {
    const reservation = await Reservation.findById(req.params.id)
      .populate('vol')
      .populate('sejour')
    if (!reservation) return res.status(404).json({ message: 'Réservation introuvable' })
    res.json(reservation)
  } catch (err) { next(err) }
}

export default {
  createReservation,
  listMyReservations,
  listAllReservations,
  updateReservationStatus,
  getReservationById
}

