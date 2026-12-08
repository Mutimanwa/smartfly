# SmartFly

Plateforme de réservation de vols et de séjours haut de gamme.
Frontend **React 19 + Vite 8 + Tailwind CSS 4**, API **Express + MongoDB (Mongoose)**, authentification **JWT**.

---

## Fonctionnalités

### Espace voyageur
- Tableau de bord (voyages, dépenses, prochain départ)
- Catalogue de vols filtrable (destination, budget, tri) et de séjours
- Tunnel de réservation en 3 étapes : voyageurs & options → paiement → confirmation
- Liste des voyages avec filtres (à venir / annulés), annulation, détail du dossier
- Profil : mise à jour des informations et du mot de passe

### Espace administration
- Dashboard : KPI calculés en base, revenus mensuels (vols vs séjours), prochains départs
- Vols : liste, création, modification, suppression
- Séjours : liste, création, modification, bascule de disponibilité, suppression
- Réservations : filtres statut/type, recherche, changement de statut, détail, export CSV
- Clients : liste, création de compte, changement de rôle, historique, suppression, export
- Finances : KPI, graphique mensuel réel, transactions filtrables, export CSV
- Paramètres : profil administrateur, mot de passe

---

## Démarrage

### Prérequis
- Node.js ≥ 20
- MongoDB (local ou Atlas)

### 1. Installer les dépendances
```bash
npm install
npm install --prefix backend
```

### 2. Configurer le backend
```bash
cp backend/.env.example backend/.env
```
Variables disponibles :

| Variable | Description |
|---|---|
| `MONGODB_URI` | Chaîne de connexion MongoDB |
| `PORT` | Port de l'API (défaut `5000`) |
| `JWT_SECRET` | **Obligatoire en production** — secret de signature des tokens |
| `JWT_EXPIRES_IN` | Durée de validité du token (défaut `7d`) |
| `CORS_ORIGIN` | Origines autorisées, séparées par des virgules |

### 3. Alimenter la base et lancer
```bash
npm run seed       # crée 3 comptes, 5 vols, 3 séjours et 3 réservations
npm run backend    # API sur http://localhost:5000
npm run dev        # Front sur http://localhost:5173
```

### Comptes de démonstration
| Rôle | Email | Mot de passe |
|---|---|---|
| Administrateur | `admin@smartfly.com` | `password123` |
| Client | `client@smartfly.com` | `password123` |

---

## Démonstration sans MongoDB

Une API en mémoire reproduit les mêmes routes, sans base de données :
```bash
npm run mock        # terminal 1 — API de démo sur :5000
npm run dev         # terminal 2 — application sur :5173
```
Le proxy Vite pointe par défaut sur `http://localhost:5000`. Pour un autre port,
démarrez le mock avec `MOCK_PORT=5001` puis l'application avec
`API_PROXY_TARGET=http://localhost:5001`.

Les données sont réinitialisées à chaque redémarrage. Ce mock est uniquement destiné aux démonstrations, **pas** à la production.

---

## Pages publiques

| Route | Contenu | Source des données |
|---|---|---|
| `/` | Accueil (hero, services, destinations vedettes, avis) | contenu éditorial |
| `/destinations` | Collection de destinations, filtre par continent | **séjours et vols publiés par l'admin** |
| `/offres` | Offres remisées, prix barré, compte à rebours des départs | **séjours et vols publiés par l'admin** |
| `/a-propos` | Valeurs, méthode, chiffres clés | contenu éditorial |

Les pages `Destinations` et `Offres` se construisent au chargement à partir de
`GET /sejours` et `GET /vols` : dès qu'un administrateur publie un séjour ou un
vol, il apparaît côté public sans redéploiement. Une destination sans séjour
publié est présentée comme une liaison aérienne.

## Design de référence

Les maquettes 1440 px du dossier `maquette/` fixent la charte (indigo `#3B4FE4`,
lavande, navy, or, cartes blanches à grand rayon, libellés en petites capitales).
Les écarts corrigés et les conventions à suivre sont décrits dans
[docs/design.md](docs/design.md).

## Maquette Figma

Le design de référence (fichier privé `Xc9ZVYYB241kMMHtbLyOYu`) se branche au projet
avec un **token d'accès personnel Figma** : reportez-vous à
[docs/figma.md](docs/figma.md), puis lancez `npm run figma` pour exporter
l'arborescence et les tokens de design dans `figma-export/` (gitignoré).

---

## Vérification de bout en bout

Le parcours complet (accueil → inscription → connexion → catalogues → tunnel de
réservation → paiement → confirmation → voyages → séjours → profil → déconnexion →
administration → contrôle de rôle → 404) a été exécuté sur l'application réelle et
sur l'API : **53/53 étapes réussies**. Le détail étape par étape et les anomalies
corrigées figurent dans [VERIFICATION.md](VERIFICATION.md).

---

## Scripts

### Racine
| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement Vite |
| `npm run build` | Build de production dans `dist/` |
| `npm run lint` | ESLint sur tout le dépôt |
| `npm run backend` | API Express en mode watch |
| `npm run seed` | Réinitialise et alimente la base |
| `npm run mock` | API de démonstration en mémoire |
| `npm run test:backend` | Tests unitaires du backend (`node --test`) |

### Backend
| Commande | Effet |
|---|---|
| `npm start` | API en production |
| `npm run dev` | API avec nodemon |
| `npm run seed` | Seed MongoDB |
| `npm run mock` | API de démonstration |

---

## API

Base : `/api`. Les réponses d'erreur sont toujours `{ "message": "..." }`.

### Auth
| Méthode | Route | Accès |
|---|---|---|
| POST | `/auth/register` | Public |
| POST | `/auth/login` | Public (limité à 100 req/15 min) |
| GET | `/auth/me` | Authentifié |
| PATCH | `/auth/me` | Authentifié |
| PATCH | `/auth/me/password` | Authentifié |

### Vols
| Méthode | Route | Accès |
|---|---|---|
| GET | `/vols` | Public |
| GET | `/vols/:id` | Public |
| POST | `/vols` | Admin |
| PATCH | `/vols/:id` | Admin |
| DELETE | `/vols/:id` | Admin |

### Séjours
| Méthode | Route | Accès |
|---|---|---|
| GET | `/sejours` | Public (disponibles) |
| GET | `/sejours/:id` | Public |
| GET | `/sejours/admin` | Admin (tout le catalogue) |
| POST | `/sejours` | Admin |
| PATCH | `/sejours/:id` | Admin |
| PATCH | `/sejours/:id/availability` | Admin |
| DELETE | `/sejours/:id` | Admin |

### Réservations
| Méthode | Route | Accès |
|---|---|---|
| POST | `/reservations` | Client / Admin |
| GET | `/reservations/me` | Client |
| PATCH | `/reservations/:id/cancel` | Propriétaire |
| GET | `/reservations/admin` | Admin |
| PATCH | `/reservations/:id/status` | Admin |
| GET | `/reservations/:id` | Propriétaire ou Admin |

> Le **total** et le **statut** d'une réservation sont toujours calculés et imposés côté serveur :
> `total = (prix + bagage 50 € + assurance 30 €) × voyageurs`.

### Utilisateurs
| Méthode | Route | Accès |
|---|---|---|
| GET | `/users` | Admin |
| POST | `/users` | Admin |
| PATCH | `/users/:id/role` | Admin |
| DELETE | `/users/:id` | Admin |

### Statistiques
| Méthode | Route | Accès |
|---|---|---|
| GET | `/stats/admin` | Admin |
| GET | `/stats/financials` | Admin |

---

## Structure

```
src/
├── components/
│   ├── auth/ProtectedRoute.jsx   # Garde d'authentification et de rôle
│   ├── shared/                   # PageHeader, StatCard, Table, EmptyState…
│   └── ui/                       # Button, Input, Select, Card, Badge, Modal, Tabs
├── context/                      # AuthProvider + contexte d'authentification
├── hooks/useFetch.js             # Chargement API + états loading/error/reload
├── layouts/                      # AuthLayout, DashboardLayout
├── lib/format.js                 # Formats monétaires/dates & libellés de statut
├── pages/                        # leading, auth, clients, admin
└── services/api.js               # Client HTTP (token, erreurs, 401 global)

backend/
├── server.js                     # Express : helmet, CORS, rate-limit, erreurs
├── seed.js                       # Jeu de données de démonstration
├── mockApi.js                    # API en mémoire (démonstration)
└── src/
    ├── config/                   # env.js (dotenv + config), db.js
    ├── controllers/ middleware/ models/ routes/
    └── utils/pricing.js          # Calcul du total et des références
```

---

## Sécurité

- Mots de passe hashés avec **bcrypt**
- JWT signés avec `JWT_SECRET` (avertissement au démarrage si absent, erreur bloquante en production)
- `helmet`, CORS restreignable, rate-limit sur l'authentification
- Contrôle d'accès par rôle (`authenticate` + `authorize`) et vérification de propriété des réservations
- Aucun prix ni statut accepté depuis le client lors de la création d'une réservation
- `.env` exclu du dépôt Git

---

## Choix de conception

- **Design system unique** : palette de marque (`brand`, `navy`, `gold`), typographie unique **Poppins**, composants réutilisables, aucun emoji décoratif (icônes `lucide-react` uniquement).
- **Confiance serveur** : les montants, statuts et références sont produits par l'API.
- **États explicites** : chaque écran gère chargement, erreur et vide.
