import Vol from '../models/Vol.js'

export const listVols = async (req, res, next) => {
  try {
    const vols = await Vol.find().sort({ departureAt: 1 })
    res.json(vols)
  } catch (err) { next(err) }
}

export const createVol = async (req, res, next) => {
  try {
    const payload = req.body
    // Basic validation
    if (!payload.flightNumber) return res.status(400).json({ message: 'flightNumber is required' })
    const vol = await Vol.create(payload)
    res.status(201).json(vol)
  } catch (err) { next(err) }
}

export const getVolById = async (req, res, next) => {
  try {
    const vol = await Vol.findById(req.params.id)
    if (!vol) return res.status(404).json({ message: 'Vol introuvable' })
    res.json(vol)
  } catch (err) { next(err) }
}

export default { listVols, createVol, getVolById }
