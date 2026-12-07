# TODO

## Fait (cette itération)
- [x] Correction de toutes les erreurs de lint et de build
- [x] Backend : secrets (dotenv avant usage), routes protégées, erreurs normalisées en `{ message }`
- [x] `POST /vols` et `POST/DELETE /sejours` protégés admin (ex-ouvert)
- [x] `/sejours/admin` accessible (ordre des routes corrigé)
- [x] `/stats/financials` implémenté et branché
- [x] Total et statut des réservations calculés côté serveur (plus d'escalade)
- [x] IDOR réservations corrigé (propriétaire ou admin) + annulation client
- [x] CRUD vols complet (création, édition, suppression) + édition séjours
- [x] Tunnel de réservation persistant : paiement -> POST /reservations -> confirmation réelle
- [x] Authentification : JWT avec `name`/`email`, profil synchronisé via `/auth/me`
- [x] Design cohérent : composants réutilisables, icônes lucide, zéro emoji décoratif
- [x] Suppression de la double sidebar, déconnexion fonctionnelle
- [x] `api.delete` corrigé, `navigate` manquant corrigé, `key={idx}` corrigé
- [x] Seed complet (comptes admin/client, vols, séjours, réservations)
- [x] README, API et scripts documentés

## Améliorations futures
- [ ] Tests automatisés (API supertest + E2E)
- [ ] Paiement réel (Stripe) et envoi d'emails de confirmation
- [ ] Pagination côté serveur sur les grandes listes
- [ ] Mode sombre (les préférences sont déjà collectées dans l'UI)
- [ ] Gestion des langues (i18n)
- [ ] Déploiement (Docker, CI)
