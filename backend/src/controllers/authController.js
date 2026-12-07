import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'
import { config } from '../config/env.js'

const signToken = (user) =>
  jwt.sign(
    { id: user._id.toString(), role: user.role, name: user.name, email: user.email },
    config.jwtSecret,
    { expiresIn: config.jwtExpiresIn }
  )

export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body || {}
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Nom, email et mot de passe sont requis' })
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 6 caractères' })
    }
    const existing = await User.findOne({ email: String(email).toLowerCase() })
    if (existing) return res.status(400).json({ message: 'Un compte existe déjà avec cet email' })

    const hashed = await bcrypt.hash(password, 10)
    const user = await User.create({ name, email, password: hashed, phone, role: 'client' })
    res.status(201).json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    })
  } catch (err) {
    next(err)
  }
}

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {}
    if (!email || !password) {
      return res.status(400).json({ message: 'Email et mot de passe sont requis' })
    }
    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+password')
    if (!user) return res.status(401).json({ message: 'Identifiants incorrects' })
    const ok = await bcrypt.compare(password, user.password)
    if (!ok) return res.status(401).json({ message: 'Identifiants incorrects' })

    res.json({
      token: signToken(user),
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    })
  } catch (err) {
    next(err)
  }
}

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })
    res.json(user)
  } catch (err) {
    next(err)
  }
}

export const updateMe = async (req, res, next) => {
  try {
    const { name, email, phone } = req.body || {}
    const payload = {}
    if (name) payload.name = name
    if (email) payload.email = String(email).toLowerCase()
    if (phone !== undefined) payload.phone = phone

    if (payload.email) {
      const existing = await User.findOne({ email: payload.email, _id: { $ne: req.user.id } })
      if (existing) return res.status(400).json({ message: 'Cet email est déjà utilisé' })
    }

    const updated = await User.findByIdAndUpdate(req.user.id, payload, { new: true })
    if (!updated) return res.status(404).json({ message: 'Utilisateur introuvable' })
    res.json(updated)
  } catch (err) {
    next(err)
  }
}

export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body || {}
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Mot de passe actuel et nouveau mot de passe requis' })
    }
    if (String(newPassword).length < 6) {
      return res.status(400).json({ message: 'Le nouveau mot de passe doit contenir au moins 6 caractères' })
    }
    const user = await User.findById(req.user.id).select('+password')
    if (!user) return res.status(404).json({ message: 'Utilisateur introuvable' })

    const ok = await bcrypt.compare(currentPassword, user.password)
    if (!ok) return res.status(400).json({ message: 'Mot de passe actuel incorrect' })

    user.password = await bcrypt.hash(newPassword, 10)
    await user.save()
    res.json({ message: 'Mot de passe mis à jour' })
  } catch (err) {
    next(err)
  }
}

export default { register, login, getMe, updateMe, changePassword }
