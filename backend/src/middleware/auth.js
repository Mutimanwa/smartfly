import jwt from 'jsonwebtoken'
import { config } from '../config/env.js'

export const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization || ''
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null
  if (!token) return res.status(401).json({ message: 'Authentification requise' })
  try {
    const payload = jwt.verify(token, config.jwtSecret)
    req.user = payload
    next()
  } catch {
    return res.status(401).json({ message: 'Session expirée ou token invalide' })
  }
}

export const authorize = (roles = []) => (req, res, next) => {
  if (!req.user) return res.status(401).json({ message: 'Authentification requise' })
  if (roles.length === 0) return next()
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Accès refusé : privilèges insuffisants' })
  }
  next()
}

export default { authenticate, authorize }
