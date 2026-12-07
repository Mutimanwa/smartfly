import mongoose from 'mongoose'

export const RESERVATION_STATUSES = ['pending', 'confirmed', 'cancelled']

const reservationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    vol: { type: mongoose.Schema.Types.ObjectId, ref: 'Vol' },
    sejour: { type: mongoose.Schema.Types.ObjectId, ref: 'Sejour' },
    travelers: { type: Number, default: 1, min: 1 },
    options: {
      baggage: { type: Boolean, default: false },
      insurance: { type: Boolean, default: false },
    },
    passengers: [
      {
        firstName: { type: String, trim: true },
        lastName: { type: String, trim: true },
        email: { type: String, trim: true, lowercase: true },
      },
    ],
    // Uniquement du texte libre côté client, jamais le statut
    reference: { type: String, index: true },
    total: { type: Number, required: true, min: 0 },
    status: { type: String, enum: RESERVATION_STATUSES, default: 'pending', index: true },
  },
  { timestamps: true }
)

const Reservation = mongoose.model('Reservation', reservationSchema)
export default Reservation
