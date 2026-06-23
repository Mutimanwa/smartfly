import express from 'express'
import auth from './auth.js'
import vols from './vols.js'
import sejours from './sejours.js'
import reservations from './reservations.js'
import users from './users.js'

const router = express.Router()

router.use('/auth', auth)
router.use('/vols', vols)
router.use('/sejours', sejours)
router.use('/reservations', reservations)
router.use('/users', users)

export default router

