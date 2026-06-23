import express from 'express'
import * as statsController from '../controllers/statsController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

// Route pour les statistiques du dashboard (réservé aux admins)
router.get('/admin', authenticate, authorize(['admin']), statsController.getAdminStats)
// router.get('/finances', authenticate, authorize(['admin']), getFinancialStats)
export default router
