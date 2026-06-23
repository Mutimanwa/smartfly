import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import morgan from 'morgan'
import connectDB from './src/config/db.js'
import apiRouter from './src/routes/index.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Connect DB
connectDB()

// Middlewares
app.use(morgan('dev'))
app.use(cors())
app.use(express.json())

// API routes
app.use('/api', apiRouter)

app.get('/', (req, res) => {
  res.json({ ok: true, message: 'Smartfly API running' })
})

app.use((err, req, res, next) => {
  console.error(err)
  res.status(err.status || 500).json({ error: err.message || 'Server error' })
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
