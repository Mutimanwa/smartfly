import express from 'express'
import * as sejourController from '../controllers/sejourController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Côté client : lister les séjours disponibles
router.get('/', sejourController.listSejours)
router.get('/:id', sejourController.getSejourById)

// Côté admin : lister tout
router.get('/admin', authenticate, authorize(['admin']), sejourController.listAllSejours)

// Côté admin : créer / modifier / activer/désactiver
router.post('/', authenticate, authorize(['admin']), sejourController.createSejour)
router.patch('/:id', authenticate, authorize(['admin']), sejourController.updateSejour)
router.patch('/:id/availability', authenticate, authorize(['admin']), sejourController.setAvailability)

export default router

