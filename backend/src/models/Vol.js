import mongoose from 'mongoose'

const volSchema = new mongoose.Schema({
  flightNumber: { type: String, required: true },
  airline: String,
  origin: String,
  destination: String,
  departureAt: Date,
  arrivalAt: Date,
  gate: String,
  status: { type: String, default: 'scheduled' }
}, { timestamps: true })

const Vol = mongoose.model('Vol', volSchema)
export default Vol
