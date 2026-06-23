import express from 'express'
import * as volController from '../controllers/volController.js'

const router = express.Router()

router.get('/', volController.listVols)
router.get('/:id', volController.getVolById)
router.post('/', volController.createVol)

export default router
