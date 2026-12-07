import User from '../models/User.js'
import bcrypt from 'bcryptjs'

export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, { password: 0 }).sort({ createdAt: -1 })
    res.json(users)
  } catch (err) {
    next(err)
  }
}

export const createUser = async (req, res, next) => {
  try {
    const { name, email, password, role = 'client' } = req.body || {}
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Nom, email et mot de passe sont requis' })
    }
    if (!['admin', 'client'].includes(role)) {
      return res.status(400).json({ message: 'Rôle invalide' })
    }
    const existing = await User.findOne({ email: String(email).toLowerCase() })
    if (existing) return res.status(400).json({ message: 'Un compte existe déjà avec cet email' })

    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hashed, role })
    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role })
  } catch (err) {
    next(err)
  }
}

export const updateUserRole = async (req, res, next) => {
  try {
    const { role } = req.body || {}
    if (!role) return res.status(400).json({ message: 'Le rôle est requis' })
    if (!['admin', 'client'].includes(role)) {
      return res.status(400).json({ message: 'Rôle invalide' })
    }
    const updated = await User.findByIdAndUpdate(req.params.id, { role }, { new: true }).select(
      '-password'
    )
    if (!updated) return res.status(404).json({ message: 'Utilisateur introuvable' })
    res.json(updated)
  } catch (err) {
    next(err)
  }
}

export const deleteUser = async (req, res, next) => {
  try {
    if (req.params.id === req.user.id) {
      return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' })
    }
    const deleted = await User.findByIdAndDelete(req.params.id)
    if (!deleted) return res.status(404).json({ message: 'Utilisateur introuvable' })
    res.json({ message: 'Utilisateur supprimé' })
  } catch (err) {
    next(err)
  }
}

export default { listUsers, createUser, updateUserRole, deleteUser }
