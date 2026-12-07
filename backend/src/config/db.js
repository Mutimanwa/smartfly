import './env.js'
import mongoose from 'mongoose'
import { config } from './env.js'

const connectDB = async () => {
  try {
    mongoose.set('strictQuery', true)
    await mongoose.connect(config.mongodbUri)
    console.log('MongoDB connected')
  } catch (err) {
    console.error('MongoDB connection error:', err.message)
    process.exit(1)
  }
}

export default connectDB
