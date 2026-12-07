import './src/config/env.js'
import bcrypt from 'bcryptjs'
import connectDB from './src/config/db.js'
import User from './src/models/User.js'
import Vol from './src/models/Vol.js'
import Sejour from './src/models/Sejour.js'
import Reservation from './src/models/Reservation.js'

const daysFromNow = (days, hour = 10) => {
  const d = new Date()
  d.setDate(d.getDate() + days)
  d.setHours(hour, 0, 0, 0)
  return d
}

const sampleUsers = async () => {
  const password = await bcrypt.hash('password123', 10)
  return [
    { name: 'Nelson Blessing', email: 'admin@smartfly.com', password, role: 'admin' },
    { name: 'Julien Lahaye', email: 'client@smartfly.com', password, role: 'client' },
    { name: 'Sophie Marchand', email: 'sophie@smartfly.com', password, role: 'client' },
  ]
}

const sampleVols = [
  {
    flightNumber: 'AF274',
    airline: 'Air France',
    departureCity: 'Paris (CDG)',
    destination: 'Tokyo (HND)',
    price: 890,
    departureAt: daysFromNow(12, 8),
    arrivalAt: daysFromNow(13, 6),
    gate: 'C-12',
    aircraft: 'Boeing 787-9',
    status: 'scheduled',
  },
  {
    flightNumber: 'EK074',
    airline: 'Emirates',
    departureCity: 'Paris (CDG)',
    destination: 'Dubaï (DXB)',
    price: 640,
    departureAt: daysFromNow(4, 14),
    arrivalAt: daysFromNow(4, 23),
    gate: 'F-08',
    aircraft: 'Airbus A380',
    status: 'scheduled',
  },
  {
    flightNumber: 'JL042',
    airline: 'Japan Airlines',
    departureCity: 'Tokyo (HND)',
    destination: 'Paris (CDG)',
    price: 980,
    departureAt: daysFromNow(20, 11),
    arrivalAt: daysFromNow(20, 17),
    gate: 'A-03',
    aircraft: 'Boeing 777-300ER',
    status: 'delayed',
  },
  {
    flightNumber: 'QR004',
    airline: 'Qatar Airways',
    departureCity: 'Paris (CDG)',
    destination: 'Doha (DOH)',
    price: 520,
    departureAt: daysFromNow(2, 7),
    arrivalAt: daysFromNow(2, 15),
    gate: 'B-21',
    aircraft: 'Airbus A350',
    status: 'scheduled',
  },
]

const sampleSejours = [
  {
    title: 'Park Hyatt Tokyo',
    location: 'Tokyo, Japon',
    description:
      'Suite junior avec vue sur le mont Fuji, service attentif et expériences locales exclusives.',
    price: 540,
    available: true,
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Ritz Carlton Bali',
    location: 'Bali, Indonésie',
    description: 'Resort luxueux avec spa, piscine à débordement et accès privé à la plage.',
    price: 1120,
    available: true,
    image:
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'The Grand Parisian',
    location: 'Paris, France',
    description: 'Séjour business au style parisien : confort haut de gamme et emplacement central.',
    price: 320,
    available: false,
    image:
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80',
  },
]

const seed = async () => {
  await connectDB()

  await Promise.all([
    Reservation.deleteMany({}),
    Vol.deleteMany({}),
    Sejour.deleteMany({}),
    User.deleteMany({}),
  ])

  const users = await User.insertMany(await sampleUsers())
  const vols = await Vol.insertMany(sampleVols)
  const sejours = await Sejour.insertMany(sampleSejours)

  const client = users.find((u) => u.email === 'client@smartfly.com')
  const sophie = users.find((u) => u.email === 'sophie@smartfly.com')

  const reservations = await Reservation.insertMany([
    {
      user: client._id,
      vol: vols[0]._id,
      travelers: 1,
      options: { baggage: true, insurance: false },
      passengers: [{ firstName: 'Julien', lastName: 'Lahaye', email: 'client@smartfly.com' }],
      total: 940,
      status: 'confirmed',
    },
    {
      user: sophie._id,
      sejour: sejours[1]._id,
      travelers: 2,
      options: { baggage: false, insurance: true },
      passengers: [
        { firstName: 'Sophie', lastName: 'Marchand', email: 'sophie@smartfly.com' },
        { firstName: 'Paul', lastName: 'Marchand', email: 'paul@example.com' },
      ],
      total: 2300,
      status: 'pending',
    },
    {
      user: client._id,
      sejour: sejours[0]._id,
      travelers: 2,
      total: 1080,
      status: 'pending',
    },
  ])

  for (const reservation of reservations) {
    reservation.reference = `SMF-${String(reservation._id).slice(-6).toUpperCase()}`
    await reservation.save()
  }

  console.log('Seed terminé')
  console.log('  Admin  : admin@smartfly.com / password123')
  console.log('  Client : client@smartfly.com / password123')
  process.exit(0)
}

seed().catch((e) => {
  console.error(e)
  process.exit(1)
})
