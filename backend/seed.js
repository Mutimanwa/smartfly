import dotenv from 'dotenv'
import connectDB from './src/config/db.js'
import Vol from './src/models/Vol.js'
import Sejour from './src/models/Sejour.js'
dotenv.config()

const sampleVols = [
  { flightNumber: 'AF274', airline: 'Air France', origin: 'CDG', destination: 'HND', departureAt: new Date(), arrivalAt: new Date(), gate: 'C-12', status: 'on-time' },
  { flightNumber: 'EK074', airline: 'Emirates', origin: 'CDG', destination: 'DXB', departureAt: new Date(), arrivalAt: new Date(), gate: 'F-08', status: 'delayed' }
]

const sampleSejours = [
  {
    title: 'Park Hyatt Tokyo',
    location: 'Tokyo, Japon',
    description: 'Un séjour premium au cœur de Tokyo : suite junior, service attentif et expériences locales.',
    price: 540,
    available: true,
  },
  {
    title: 'Ritz Carlton Bali',
    location: 'Bali, Indonésie',
    description: 'Un resort luxueux avec spa, piscine et accès privilégié aux activités de l’île.',
    price: 1120,
    available: true,
  },
  {
    title: 'The Grand Parisian',
    location: 'Paris, France',
    description: 'Séjour business au style parisien : confort haut de gamme et emplacement central.',
    price: 320,
    available: false,
  },
]

const seed = async () => {
  await connectDB()

  await Vol.deleteMany({})
  await Sejour.deleteMany({})

  await Vol.insertMany(sampleVols)
  await Sejour.insertMany(sampleSejours)

  console.log('Seed done')
  process.exit(0)
}

seed().catch(e => { console.error(e); process.exit(1) })
