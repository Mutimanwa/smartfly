import express from 'express'
import * as volController from '../controllers/volController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Public : consulter le catalogue de vols
router.get('/', volController.listVols)
router.get('/:id', volController.getVolById)

// Admin : gestion du catalogue
router.post('/', authenticate, authorize(['admin']), volController.createVol)
router.patch('/:id', authenticate, authorize(['admin']), volController.updateVol)
router.delete('/:id', authenticate, authorize(['admin']), volController.deleteVol)

export default router
