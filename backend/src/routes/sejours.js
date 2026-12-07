import express from 'express'
import * as sejourController from '../controllers/sejourController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Admin : routes spécifiques déclarées AVANT les routes /:id
router.get('/admin', authenticate, authorize(['admin']), sejourController.listAllSejours)
router.post('/', authenticate, authorize(['admin']), sejourController.createSejour)
router.patch('/:id/availability', authenticate, authorize(['admin']), sejourController.setAvailability)
router.patch('/:id', authenticate, authorize(['admin']), sejourController.updateSejour)
router.delete('/:id', authenticate, authorize(['admin']), sejourController.deleteSejour)

// Public : catalogue des séjours disponibles
router.get('/', sejourController.listSejours)
router.get('/:id', sejourController.getSejourById)

export default router
