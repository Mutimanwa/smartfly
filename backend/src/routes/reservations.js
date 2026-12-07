import express from 'express'
import * as reservationController from '../controllers/reservationController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Client
router.post('/', authenticate, authorize(['client', 'admin']), reservationController.createReservation)
router.get('/me', authenticate, reservationController.listMyReservations)
router.patch('/:id/cancel', authenticate, reservationController.cancelMyReservation)

// Admin (déclaré avant /:id)
router.get('/admin', authenticate, authorize(['admin']), reservationController.listAllReservations)
router.patch('/:id/status', authenticate, authorize(['admin']), reservationController.updateReservationStatus)

// Client propriétaire ou admin (vérifié dans le contrôleur)
router.get('/:id', authenticate, reservationController.getReservationById)

export default router
