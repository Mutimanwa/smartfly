# TODO-next - Intégration front backend

## Backend déjà fait
- Auth (JWT) : OK
- Sejours (GET /api/sejours, GET /api/sejours/admin, CRUD admin) : OK
- Reservations (me/admin + update status) : OK
- Users admin : OK

## Front à compléter (aujourd’hui)
1. [x] `src/pages/clients/SejoursClient.jsx` : remplacer le mock par `api.get('/sejours')`.
   - eslint: React import retiré, setLoading géré via status initial.

2. [ ] `src/pages/admin/Sejours.jsx` : remplacer le mock par `api.get('/sejours/admin')`.
3. [ ] `src/pages/admin/Reservations.jsx` : remplacer le mock par `api.get('/reservations/admin')`.

4. [ ] (optionnel) Ajouter loader + affichage erreurs.
5. [ ] (optionnel) Brancher actions : création réservation / update status.


