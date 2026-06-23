import mongoose from 'mongoose'

const volSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true },
  airline: String,
  departureCity: String, // Ville de départ
  destination: String,   // Ville d'arrivée
  price: { type: Number, required: true, default: 0 },
  departureAt: Date,
  arrivalAt: Date,
  gate: String,
  status: { type: String, default: 'scheduled' }
}, { timestamps: true })

const Vol = mongoose.model('Vol', volSchema)
export default Vol
