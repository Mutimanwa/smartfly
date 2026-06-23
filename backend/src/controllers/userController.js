import User from '../models/User.js'

// Admin: lister tous les users (sans le champ password)
export const listUsers = async (req, res, next) => {
  try {
    const users = await User.find({}, { password: 0 })
      .sort({ createdAt: -1 })
    res.json(users)
  } catch (err) {
    next(err)
  }
}

// Admin: mettre à jour rôle d'un user
export const updateUserRole = async (req, res, next) => {
  try {
    const { id } = req.params
    const { role } = req.body || {}

    if (!role) return res.status(400).json({ message: 'role is required' })

    const allowedRoles = ['admin', 'client']
    if (!allowedRoles.includes(role)) {
      return res.status(400).json({ message: 'Invalid role' })
    }

    const updated = await User.findByIdAndUpdate(
      id,
      { role },
      { new: true, select: '-password' }
    )

    if (!updated) return res.status(404).json({ message: 'User not found' })

    res.json(updated)
  } catch (err) {
    next(err)
  }
}

// Admin: supprimer un user
export const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params

    const deleted = await User.findByIdAndDelete(id)
    if (!deleted) return res.status(404).json({ message: 'User not found' })

    res.json({ message: 'User deleted' })
  } catch (err) {
    next(err)
  }
}

export default {
  listUsers,
  updateUserRole,
  deleteUser
}

