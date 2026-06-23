import Sejour from '../models/Sejour.js'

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
    const payload = req.body || {}

    if (!payload.title) {
      return res.status(400).json({ message: 'title is required' })
    }

    const sejour = await Sejour.create(payload)
    res.status(201).json(sejour)
  } catch (err) {
    next(err)
  }
}

export const updateSejour = async (req, res, next) => {
  try {
    const { id } = req.params
    const payload = req.body || {}

    const sejour = await Sejour.findByIdAndUpdate(id, payload, { new: true })
    if (!sejour) return res.status(404).json({ message: 'Sejour not found' })

    res.json(sejour)
  } catch (err) {
    next(err)
  }
}

export const setAvailability = async (req, res, next) => {
  try {
    const { id } = req.params
    const { available } = req.body || {}

    if (typeof available !== 'boolean') {
      return res.status(400).json({ message: 'available must be boolean' })
    }

    const sejour = await Sejour.findByIdAndUpdate(id, { available }, { new: true })
    if (!sejour) return res.status(404).json({ message: 'Sejour not found' })

    res.json(sejour)
  } catch (err) {
    next(err)
  }
}

export const getSejourById = async (req, res, next) => {
  try {
    const sejour = await Sejour.findById(req.params.id)
    if (!sejour) return res.status(404).json({ message: 'Séjour introuvable' })
    res.json(sejour)
  } catch (err) { next(err) }
}

export default {
  listSejours,
  listAllSejours,
  createSejour,
  updateSejour,
  setAvailability,
  getSejourById
}

