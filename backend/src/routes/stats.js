import express from 'express'
import * as statsController from '../controllers/statsController.js'
import { authenticate, authorize } from '../middleware/auth.js'

const router = express.Router()

router.get('/admin', authenticate, authorize(['admin']), statsController.getAdminStats)
router.get('/financials', authenticate, authorize(['admin']), statsController.getFinancials)

export default router
