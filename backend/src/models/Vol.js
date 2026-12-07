import mongoose from 'mongoose'

export const VOL_STATUSES = ['scheduled', 'delayed', 'cancelled']

const volSchema = new mongoose.Schema(
  {
    flightNumber: { type: String, required: true, trim: true, uppercase: true },
    airline: { type: String, required: true, trim: true },
    departureCity: { type: String, required: true, trim: true },
    destination: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0, default: 0 },
    departureAt: { type: Date, required: true },
    arrivalAt: Date,
    gate: String,
    aircraft: String,
    status: { type: String, enum: VOL_STATUSES, default: 'scheduled' },
  },
  { timestamps: true }
)

const Vol = mongoose.model('Vol', volSchema)
export default Vol
