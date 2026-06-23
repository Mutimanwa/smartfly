import mongoose from 'mongoose'

const sejourSchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: String,
  description: String,
  price: Number,
  available: { type: Boolean, default: true }
}, { timestamps: true })

const Sejour = mongoose.model('Sejour', sejourSchema)
export default Sejour
