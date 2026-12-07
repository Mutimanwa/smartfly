import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import connectDB from './src/config/db.js'
import apiRouter from './src/routes/index.js'

const app = express()
const PORT = process.env.PORT || 5000

// --- Middlewares de sécurité ---
app.use(helmet({ crossOriginResourcePolicy: false }))
app.use(
  cors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
    credentials: true,
  })
)
app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'))
app.use(express.json({ limit: '1mb' }))

// Anti-bruteforce sur les routes d'authentification
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop de tentatives, veuillez réessayer dans quelques minutes.' },
})
app.use('/api/auth/login', authLimiter)
app.use('/api/auth/register', authLimiter)

// --- Routes API ---
app.use('/api', apiRouter)

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Smartfly API running' })
})

// 404 JSON
app.use((req, res) => {
  res.status(404).json({ message: 'Route introuvable' })
})

// Gestion centralisée des erreurs : toutes les réponses portent `message`
app.use((err, req, res, next) => {
  void next
  console.error(err)
  if (err?.name === 'CastError') {
    return res.status(400).json({ message: 'Identifiant invalide' })
  }
  if (err?.name === 'ValidationError') {
    return res.status(400).json({ message: err.message })
  }
  if (err?.code === 11000) {
    return res.status(409).json({ message: 'Cette valeur existe déjà' })
  }
  res.status(err.status || 500).json({ message: err.message || 'Erreur serveur' })
})

const start = async () => {
  await connectDB()
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
}

start()

export default app
