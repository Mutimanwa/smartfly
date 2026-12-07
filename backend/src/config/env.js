// IMPORTANT : ce module doit être importé en tout premier.
// Les imports ES sont hissés, donc `dotenv.config()` doit être exécuté
// dans un module feuille importé avant tout accès à `process.env`.
import dotenv from 'dotenv'

dotenv.config()

const required = ['JWT_SECRET']
if (process.env.NODE_ENV === 'production') {
  for (const key of required) {
    if (!process.env[key]) {
      throw new Error(`Variable d'environnement manquante : ${key}`)
    }
  }
}

if (!process.env.JWT_SECRET) {
  console.warn(
    "[config] JWT_SECRET absent : utilisation d'un secret de développement. " +
      'Définissez JWT_SECRET dans backend/.env avant toute mise en production.'
  )
}

export const config = {
  port: Number(process.env.PORT) || 5000,
  mongodbUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/smartfly',
  jwtSecret: process.env.JWT_SECRET || 'dev-only-insecure-secret',
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '7d',
  isProduction: process.env.NODE_ENV === 'production',
}

export default config
