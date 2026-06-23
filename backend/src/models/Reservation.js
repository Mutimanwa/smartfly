import mongoose from 'mongoose'

const reservationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  vol: { type: mongoose.Schema.Types.ObjectId, ref: 'Vol' },
  sejour: { type: mongoose.Schema.Types.ObjectId, ref: 'Sejour' },
  total: Number,
  status: { type: String, enum: ['pending','confirmed','cancelled'], default: 'pending' }
}, { timestamps: true })

const Reservation = mongoose.model('Reservation', reservationSchema)
export default Reservation
