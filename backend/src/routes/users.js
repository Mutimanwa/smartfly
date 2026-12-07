import express from 'express'
import * as userController from '../controllers/userController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

router.get('/', authenticate, authorize(['admin']), userController.listUsers)
router.post('/', authenticate, authorize(['admin']), userController.createUser)
router.patch('/:id/role', authenticate, authorize(['admin']), userController.updateUserRole)
router.delete('/:id', authenticate, authorize(['admin']), userController.deleteUser)

export default router
