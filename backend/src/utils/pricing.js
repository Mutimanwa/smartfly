// Génère une référence lisible de type SMF-4F2A9C
export const buildReference = (id) =>
  `SMF-${String(id).slice(-6).toUpperCase()}`

// Calcule le total d'une réservation côté serveur (jamais fourni par le client)
export const computeTotal = ({ price, travelers = 1, options = {} }) => {
  const base = Number(price) || 0
  const extra = (options.baggage ? 50 : 0) + (options.insurance ? 30 : 0)
  return (base + extra) * travelers
}
