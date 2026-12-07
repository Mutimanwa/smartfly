/**
 * Régression : accès au détail d'une réservation.
 *
 * Bug d'origine — `canAccess` comparait `reservation.user.toString()` à
 * l'identifiant du token. Or `getReservationById` peuple `user` : le champ est
 * alors un document, dont `toString()` vaut « [object Object] ». Toute demande
 * du propriétaire recevait donc un 403 alors que le dossier lui appartenait.
 *
 * Lancement : npm test   (depuis backend/, ou npm run test:backend à la racine)
 */
import test from 'node:test'
import assert from 'node:assert/strict'
import { ownerIdOf, canAccessOwnedDocument } from '../src/utils/ownership.js'

const OWNER_ID = '6b16cf94792445c4bc0eaa8c'
const OTHER_ID = '6b16cf94792445c4bc0eaa91'

// ObjectId brut, tel que renvoyé sans populate
const rawObjectId = { toString: () => OWNER_ID }

// Document peuplé, tel que renvoyé par .populate('user', 'name email')
const populatedUser = { _id: OWNER_ID, name: 'Julien Lahaye', email: 'julien@smartfly.com' }

const owner = { id: OWNER_ID, role: 'client' }
const otherClient = { id: OTHER_ID, role: 'client' }
const admin = { id: OTHER_ID, role: 'admin' }

test('ownerIdOf extrait l’identifiant d’un ObjectId brut', () => {
  assert.equal(ownerIdOf(rawObjectId), OWNER_ID)
})

test('ownerIdOf extrait l’identifiant d’un document peuplé', () => {
  assert.equal(ownerIdOf(populatedUser), OWNER_ID)
  // L'ancien comportement, qui provoquait le 403 :
  assert.equal(String(populatedUser), '[object Object]')
})

test('ownerIdOf gère null et undefined', () => {
  assert.equal(ownerIdOf(null), null)
  assert.equal(ownerIdOf(undefined), null)
})

test('le propriétaire accède à son dossier, peuplé ou non', () => {
  assert.equal(canAccessOwnedDocument({ user: rawObjectId }, owner), true)
  assert.equal(canAccessOwnedDocument({ user: populatedUser }, owner), true)
})

test('un autre client est refusé', () => {
  assert.equal(canAccessOwnedDocument({ user: rawObjectId }, otherClient), false)
  assert.equal(canAccessOwnedDocument({ user: populatedUser }, otherClient), false)
})

test('un administrateur accède à n’importe quel dossier', () => {
  assert.equal(canAccessOwnedDocument({ user: populatedUser }, admin), true)
})

test('sans utilisateur authentifié, l’accès est refusé', () => {
  assert.equal(canAccessOwnedDocument({ user: populatedUser }, null), false)
})
