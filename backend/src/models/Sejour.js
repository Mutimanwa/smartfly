import mongoose from 'mongoose'

const sejourSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    description: String,
    price: { type: Number, required: true, min: 0, default: 0 },
    available: { type: Boolean, default: true },
    image: String,
  },
  { timestamps: true }
)

const Sejour = mongoose.model('Sejour', sejourSchema)
export default Sejour
