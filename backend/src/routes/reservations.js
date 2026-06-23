import express from 'express'
import * as reservationController from '../controllers/reservationController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Client
router.post('/', authenticate, authorize(['client']), reservationController.createReservation)
router.get('/me', authenticate, authorize(['client']), reservationController.listMyReservations)

// Admin
router.get('/admin', authenticate, authorize(['admin']), reservationController.listAllReservations)
router.patch('/:id/status', authenticate, authorize(['admin']), reservationController.updateReservationStatus)
router.get('/:id', authenticate, reservationController.getReservationById)

export default router

