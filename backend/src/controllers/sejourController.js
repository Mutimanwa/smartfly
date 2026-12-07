import Sejour from '../models/Sejour.js'

const parseSejourPayload = (body = {}) => {
  const payload = {}
  if (body.title !== undefined) payload.title = body.title
  if (body.location !== undefined) payload.location = body.location
  if (body.description !== undefined) payload.description = body.description
  if (body.image !== undefined) payload.image = body.image
  if (body.price !== undefined) payload.price = Number(body.price)
  if (body.available !== undefined) payload.available = Boolean(body.available)
  return payload
}

export const listSejours = async (req, res, next) => {
  try {
    const sejours = await Sejour.find({ available: true }).sort({ createdAt: -1 })
    res.json(sejours)
  } catch (err) {
    next(err)
  }
}

export const listAllSejours = async (req, res, next) => {
  try {
    const sejours = await Sejour.find().sort({ createdAt: -1 })
    res.json(sejours)
  } catch (err) {
    next(err)
  }
}

export const createSejour = async (req, res, next) => {
  try {
    const payload = parseSejourPayload(req.body)
    if (!payload.title || !payload.location) {
      return res.status(400).json({ message: 'Titre et localisation sont requis' })
    }
    if (payload.price === undefined || Number.isNaN(payload.price) || payload.price < 0) {
      return res.status(400).json({ message: 'Le prix doit être un nombre positif' })
    }
    const sejour = await Sejour.create(payload)
    res.status(201).json(sejour)
  } catch (err) {
    next(err)
  }
}

export const updateSejour = async (req, res, next) => {
  try {
    const payload = parseSejourPayload(req.body)
    const sejour = await Sejour.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    })
    if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
    res.json(sejour)
  } catch (err) {
    next(err)
  }
}

export const setAvailability = async (req, res, next) => {
  try {
    const { available } = req.body || {}
    if (typeof available !== 'boolean') {
      return res.status(400).json({ message: 'Le champ available doit être un booléen' })
    }
    const sejour = await Sejour.findByIdAndUpdate(req.params.id, { available }, { new: true })
    if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
    res.json(sejour)
  } catch (err) {
    next(err)
  }
}

export const deleteSejour = async (req, res, next) => {
  try {
    const sejour = await Sejour.findByIdAndDelete(req.params.id)
    if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
    res.json({ message: 'Séjour supprimé' })
  } catch (err) {
    next(err)
  }
}

export const getSejourById = async (req, res, next) => {
  try {
    const sejour = await Sejour.findById(req.params.id)
    if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
    res.json(sejour)
  } catch (err) {
    next(err)
  }
}

export default {
  listSejours,
  listAllSejours,
  createSejour,
  updateSejour,
  setAvailability,
  deleteSejour,
  getSejourById,
}
