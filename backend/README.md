# SmartFly — API

API REST Express + MongoDB pour la plateforme SmartFly.

## Démarrage

```bash
cp .env.example .env      # renseigner MONGODB_URI et JWT_SECRET
npm install
npm run seed              # données de démonstration
npm run dev               # ou: npm start
```

L'API écoute par défaut sur `http://localhost:5000`, préfixe `/api`.

## Variables d'environnement

| Variable | Défaut | Description |
|---|---|---|
| `MONGODB_URI` | `mongodb://localhost:27017/smartfly` | Connexion MongoDB |
| `PORT` | `5000` | Port d'écoute |
| `JWT_SECRET` | — | **Requis en production** |
| `JWT_EXPIRES_IN` | `7d` | Durée du token |
| `CORS_ORIGIN` | *toutes* | Liste d'origines séparées par des virgules |

## Organisation

```
server.js              # Application Express (sécurité, erreurs, démarrage)
seed.js                # Jeu de données (3 comptes, 5 vols, 3 séjours, 3 réservations)
mockApi.js             # API en mémoire pour démonstration sans MongoDB
src/
├── config/env.js      # Chargement de dotenv + configuration validée
├── config/db.js       # Connexion Mongoose
├── models/            # User, Vol, Sejour, Reservation
├── controllers/       # auth, vol, sejour, reservation, user, stats
├── middleware/auth.js # authenticate / authorize(roles)
├── routes/            # Montage des routeurs sous /api
└── utils/pricing.js   # computeTotal / buildReference
```

## Conventions

- Réponses d'erreur : `{ "message": "..." }`, codes HTTP explicites.
- Toutes les routes d'écriture sont protégées (`authenticate` + `authorize(['admin'])`).
- `POST /api/reservations` ignore les champs `total` et `status` envoyés par le client.
- `GET /api/sejours/admin` est déclaré **avant** `/:id` pour éviter les conflits de routage.

## Tests

```bash
npm test              # depuis backend/ (ou npm run test:backend à la racine)
```

`node --test` sans dépendance externe. Les tests couvrent les règles d'accès aux
documents (propriétaire, autre client, administrateur) — voir
`test/ownership.test.js`.

## Comptes du seed

| Rôle | Email | Mot de passe |
|---|---|---|
| Admin | `admin@smartfly.com` | `password123` |
| Client | `client@smartfly.com` | `password123` |
