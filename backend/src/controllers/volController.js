import Vol, { VOL_STATUSES } from '../models/Vol.js'

const parseVolPayload = (body = {}) => {
  const payload = {}
  const fields = ['flightNumber', 'airline', 'departureCity', 'destination', 'gate', 'aircraft']
  for (const field of fields) {
    if (body[field] !== undefined) payload[field] = body[field]
  }
  if (body.price !== undefined) payload.price = Number(body.price)
  if (body.departureAt) payload.departureAt = new Date(body.departureAt)
  if (body.arrivalAt) payload.arrivalAt = new Date(body.arrivalAt)
  if (body.status !== undefined) payload.status = body.status
  return payload
}

export const listVols = async (req, res, next) => {
  try {
    const filter = {}
    if (req.query.destination) {
      filter.destination = new RegExp(String(req.query.destination), 'i')
    }
    if (req.query.onlyUpcoming === 'true') {
      filter.departureAt = { $gte: new Date() }
    }
    const vols = await Vol.find(filter).sort({ departureAt: 1 })
    res.json(vols)
  } catch (err) {
    next(err)
  }
}

export const getVolById = async (req, res, next) => {
  try {
    const vol = await Vol.findById(req.params.id)
    if (!vol) return res.status(404).json({ message: 'Vol introuvable' })
    res.json(vol)
  } catch (err) {
    next(err)
  }
}

export const createVol = async (req, res, next) => {
  try {
    const payload = parseVolPayload(req.body)
    if (!payload.flightNumber || !payload.departureCity || !payload.destination) {
      return res
        .status(400)
        .json({ message: 'Numéro de vol, ville de départ et destination sont requis' })
    }
    if (!payload.departureAt || Number.isNaN(payload.departureAt.getTime())) {
      return res.status(400).json({ message: "La date de départ est requise et doit être valide" })
    }
    if (payload.arrivalAt && payload.arrivalAt < payload.departureAt) {
      return res.status(400).json({ message: "L'arrivée ne peut pas précéder le départ" })
    }
    const vol = await Vol.create(payload)
    res.status(201).json(vol)
  } catch (err) {
    next(err)
  }
}

export const updateVol = async (req, res, next) => {
  try {
    const payload = parseVolPayload(req.body)
    if (payload.status && !VOL_STATUSES.includes(payload.status)) {
      return res.status(400).json({ message: 'Statut de vol invalide' })
    }
    const vol = await Vol.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    })
    if (!vol) return res.status(404).json({ message: 'Vol introuvable' })
    res.json(vol)
  } catch (err) {
    next(err)
  }
}

export const deleteVol = async (req, res, next) => {
  try {
    const vol = await Vol.findByIdAndDelete(req.params.id)
    if (!vol) return res.status(404).json({ message: 'Vol introuvable' })
    res.json({ message: 'Vol supprimé' })
  } catch (err) {
    next(err)
  }
}

export default { listVols, getVolById, createVol, updateVol, deleteVol }
