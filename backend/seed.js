import dotenv from 'dotenv'
import connectDB from './src/config/db.js'
import Vol from './src/models/Vol.js'

dotenv.config()

const sampleVols = [
  { flightNumber: 'AF274', airline: 'Air France', origin: 'CDG', destination: 'HND', departureAt: new Date(), arrivalAt: new Date(), gate: 'C-12', status: 'on-time' },
  { flightNumber: 'EK074', airline: 'Emirates', origin: 'CDG', destination: 'DXB', departureAt: new Date(), arrivalAt: new Date(), gate: 'F-08', status: 'delayed' }
]

const seed = async () => {
  await connectDB()
  await Vol.deleteMany({})
  await Vol.insertMany(sampleVols)
  console.log('Seed done')
  process.exit(0)
}

seed().catch(e => { console.error(e); process.exit(1) })
