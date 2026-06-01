src/
├── assets/                  # Logos, illustrations, images de fond
│   ├── logo-smartfly.svg
│   └── hero-bg.jpg
│
├── components/              # Composants UI globaux, atomiques et réutilisables
│   ├── ui/
│   │   ├── Button.jsx       # Bouton customisé avec les variantes brand, gold, etc.
│   │   ├── Input.jsx        # Champs de formulaire stylisés v4
│   │   ├── Badge.jsx        # Badges de statut (Confirmé, En attente, Annulé)
│   │   └── Card.jsx         # Conteneur de base avec ombres et arrondis
│   └── shared/
│       ├── Table.jsx        # Tableau générique pour les listes (Vols, Clients)
│       └── StatCard.jsx     # Les cartes de KPI avec mini-courbes (Revenus, Vols)
│
├── context/                 # Gestion des états globaux
│   ├── AuthContext.jsx      # Connexion, déconnexion, rôles (Admin vs Client)
│   └── ThemeContext.jsx     # Mode clair / sombre (optionnel pour la suite)
│
├── layouts/                 # Les structures de mise en page (Coques)
│   ├── AuthLayout.jsx       # Layout asymétrique (Écran de connexion)
│   └── DashboardLayout.jsx  # Structure commune Sidebar + Topbar + Zone de contenu
│
├── pages/                   # Les pages de l'application classées par espace
│   ├── Landing/             # Site vitrine (Landing page principale)
│   │   └── Home.jsx
│   │
│   ├── Auth/                # Authentification
│   │   └── Login.jsx        # Page "Bon retour"
│   │
│   ├── Client/              # Espace Voyageur (Julien L.)
│   │   ├── Dashboard.jsx    # Tableau de bord client
│   │   ├── MesVoyages.jsx   # Liste des voyages
│   │   ├── DetailVoyage.jsx # Planning, documents, météo locale
│   │   └── Paiement.jsx     # Tunnel d'achat / Formulaire de carte
│   │
│   └── Admin/               # Espace Gestion (Nelson Blessing)
│       ├── Dashboard.jsx    # Vue d'ensemble agence
│       ├── Vols/            # Gestion des vols (Liste + Nouveau Vol)
│       ├── Sejours/         # Gestion des hôtels (Liste + Nouvel Établissement)
│       ├── Reservations.jsx # Liste de toutes les réservations
│       ├── Clients.jsx      # Liste et fidélité des clients
│       └── Finances.jsx     # Analyse des revenus et transactions
│
├── App.jsx                  # Point d'entrée des routes et de la logique
└── main.jsx