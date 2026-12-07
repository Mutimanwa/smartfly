/**
 * Normalisation du propriétaire d'un document.
 *
 * Un champ de référence Mongoose prend deux formes selon la requête :
 *   - `ObjectId` brut quand le document est lu sans populate ;
 *   - sous-document (`{ _id, name, email }`) quand le champ est peuplé.
 *
 * Comparer directement `reservation.user.toString()` échoue dans le second cas :
 * la conversion donne `"[object Object]"`, la comparaison avec l'identifiant du
 * token est donc fausse, et le propriétaire légitime reçoit un 403.
 */
export const ownerIdOf = (value) => {
  if (value === null || value === undefined) return null
  if (typeof value === 'object' && value._id != null) return String(value._id)
  return String(value)
}

/**
 * L'utilisateur peut-il consulter ce document ?
 * Un administrateur a toujours accès ; un client seulement à ses propres dossiers.
 */
export const canAccessOwnedDocument = (document, user, field = 'user') => {
  if (!user) return false
  if (user.role === 'admin') return true
  return ownerIdOf(document?.[field]) === String(user.id)
}

export default { ownerIdOf, canAccessOwnedDocument }
