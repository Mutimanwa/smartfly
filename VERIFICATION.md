# Rapport de vérification de bout en bout — SmartFly

**Date :** 7 décembre 2026 · **Résultat : 53/53 étapes réussies**, 0 échec.

## Méthode

L'application réelle a été exécutée dans un DOM jsdom — mêmes composants React,
mêmes routes, même code métier que la production, compilés par Vite/oxc — branchée
sur l'API de démonstration via le proxy `/api`. Chaque étape agit comme un
utilisateur : clic sur les liens et boutons visibles, saisie dans les champs,
soumission des formulaires ; puis vérifie l'URL, le contenu affiché et la réponse
serveur (références `SMF-XXXXXX`, montants recalculés côté serveur, statuts).

L'état de démonstration est normalisé avant le parcours : le scénario est
rejouable à l'identique (exécuté plusieurs fois de suite, même résultat).

```bash
node --import ./.verify/setup.mjs .verify/walkthrough.mjs   # → 53/53
```

### Accueil et entrée

| # | Étape | Constat |
|---|-------|---------|
| 1 | ✅ Home : la landing page se charge (hero, services, destinations) | Hero + 4 services + 3 destinations rendus |
| 2 | ✅ Home → lien "S'inscrire" mène au formulaire d'inscription | Navigation /auth/register OK |

### Inscription

| # | Étape | Constat |
|---|-------|---------|
| 3 | ✅ Inscription : validation locale (champs vides bloqués) | 3 messages de validation affichés, pas de redirection |
| 4 | ✅ Inscription : mots de passe différents → refus | Confirmation du mot de passe vérifiée |
| 5 | ✅ Inscription : création réelle du compte via API | Compte créé, écran de succès affiché |
| 6 | ✅ Inscription : redirection automatique vers la connexion | Redirection /auth/login après 2s |

### Connexion et espace client

| # | Étape | Constat |
|---|-------|---------|
| 7 | ✅ Connexion : mauvais mot de passe → message d'erreur | Message "Identifiants incorrects" affiché |
| 8 | ✅ Connexion client valide → redirection vers l'espace voyageur | Dashboard client affiché avec données réelles |
| 9 | ✅ Dashboard client : profil et réservations chargés depuis l'API | Nom + références + 7 montants + 5 entrées de menu |
| 10 | ✅ Sidebar : navigation vers le catalogue de vols | Catalogue de vols ouvert |
| 11 | ✅ Catalogue vols : données réelles et filtres fonctionnels | 5 vols listés, recherche "Tokyo" → 2 résultat, réinitialisation OK |
| 12 | ✅ Catalogue vols : filtre budget | Budget max 300 € filtre correctement |

### Tunnel de réservation (vol)

| # | Étape | Constat |
|---|-------|---------|
| 13 | ✅ Vol → bouton Réserver ouvre le tunnel (étape 1) | Tunnel ouvert avec ?vol=0000000000000000000003f0 |
| 14 | ✅ Tunnel : pré-remplissage depuis l'API (vol + prix) | Vol )TP4421 · prix de base = total = 210 € |
| 15 | ✅ Tunnel : ajout/suppression de voyageurs | Ajout puis suppression de voyageur OK |
| 16 | ✅ Tunnel : options bagage + assurance recalculent le total | Total 420 € → 580 € après options (delta 160 €) |
| 17 | ✅ Tunnel : validation des noms de voyageurs | Formulaire bloqué sans identité des voyageurs |
| 18 | ✅ Tunnel : passage à l'étape paiement | Paiement ouvert avec ?type=vol&id=0000000000000000000003f0&travelers=2&baggage=true&insurance=true&total=580 |
| 19 | ✅ Paiement : récapitulatif cohérent avec l'étape 1 | Voyageurs et options reportés depuis l'étape 1 |
| 20 | ✅ Paiement : la réservation est créée côté API | Réservation créée : SMF-000434 (?id=000000000000000000000434) |
| 21 | ✅ Confirmation : statut initial et montant corrects | Statut "En attente" + montant 580 € |

### Mes voyages

| # | Étape | Constat |
|---|-------|---------|
| 22 | ✅ Confirmation → "Mes voyages" : la réservation apparaît | 22 voyages affichés, dont SMF-000434 |
| 23 | ✅ Mes voyages : filtres "À venir" / "Annulés" | Annulés: 7 · À venir: 15 · Tous: 22 |
| 24 | ✅ Mes voyages → Détail du dossier | Fiche détail ouverte : /client/voyages/000000000000000000000434 |
| 25 | ✅ Mes voyages : annulation d'une réservation | Réservation annulée et visible dans l'onglet Annulés |

### Séjours

| # | Étape | Constat |
|---|-------|---------|
| 26 | ✅ Catalogue séjours : liste et disponibilité | 2 séjours disponibles, l'indisponible masqué |
| 27 | ✅ Séjour → tunnel pré-rempli en mode séjour | Séjour réservé (1 voyageur) · SMF-000435 · tunnel complet jusqu'à la confirmation |

### Profil et déconnexion

| # | Étape | Constat |
|---|-------|---------|
| 28 | ✅ Profil : chargement des informations réelles | Nom et email chargés depuis /auth/me |
| 29 | ✅ Profil : mise à jour enregistrée côté serveur | Patch /auth/me confirmé par l'UI |
| 30 | ✅ Profil : changement de mot de passe (mauvais mot de passe refusé) | API refuse correctement l'ancien mot de passe invalide |
| 31 | ✅ Déconnexion depuis la sidebar | Token supprimé et retour à /auth/login |

### Sécurité et administration

| # | Étape | Constat |
|---|-------|---------|
| 32 | ✅ Route protégée : accès admin refusé sans session | Redirection vers la connexion |
| 33 | ✅ Connexion administrateur | Espace administration accessible |
| 34 | ✅ Dashboard admin : KPI et revenus calculés (pas statiques) | 4 KPI + 12 barres de graphique + derniers dossiers |
| 35 | ✅ Cloisonnement : un admin peut consulter l'espace client | Admin autorisé sur l'espace client (règle allowedRoles) |

### Vols (admin)

| # | Étape | Constat |
|---|-------|---------|
| 36 | ✅ Gestion des vols : liste complète | 5 vols listés |
| 37 | ✅ Gestion des vols : création d'un nouveau vol | Vol TS999 créé et visible dans la liste |
| 38 | ✅ Gestion des vols : modification du vol créé | Prix 199 € → 249 € enregistré |
| 39 | ✅ Gestion des vols : recherche puis suppression | Recherche ciblée + suppression confirmée |

### Séjours (admin)

| # | Étape | Constat |
|---|-------|---------|
| 40 | ✅ Gestion des séjours : tous les séjours (y compris indisponibles) | 3 établissements affichés, indisponible inclus |
| 41 | ✅ Gestion des séjours : bascule de disponibilité | Bascule disponible → visible client → rebascule indisponible (état restauré) |
| 42 | ✅ Gestion séjours : édition (formulaire pré-rempli) | Formulaire d'édition pré-rempli depuis /sejours/:id |

### Réservations (admin)

| # | Étape | Constat |
|---|-------|---------|
| 43 | ✅ Gestion des réservations : liste et filtres | 24 dossiers, filtres statut opérationnels |
| 44 | ✅ Gestion des réservations : changement de statut (pending → confirmed) | Statut passé à "Confirmé" via PATCH /reservations/:id/status |
| 45 | ✅ Gestion des réservations : détail dans une modale | Modale de détail ouverte puis fermée |

### Clients (admin)

| # | Étape | Constat |
|---|-------|---------|
| 46 | ✅ Gestion des clients : liste, création et rôle | Compte créé depuis l'administration |
| 47 | ✅ Gestion des clients : changement de rôle (client → admin) | Rôle promu administrateur |
| 48 | ✅ Gestion des clients : historique des réservations | Historique client consulté |

### Finances et paramètres

| # | Étape | Constat |
|---|-------|---------|
| 49 | ✅ Finances : KPI, graphique et transactions | 4 KPI + graphique 12 barres + 24 transactions |
| 50 | ✅ Finances : filtre par statut | 5 transactions en attente après filtrage |
| 51 | ✅ Paramètres admin : profil et sécurité | Profil administrateur chargé |

### Contrôles d'accès et 404

| # | Étape | Constat |
|---|-------|---------|
| 52 | ✅ Contrôle de rôle : un client ne peut pas ouvrir l'admin | Redirection /unauthorized pour un client |
| 53 | ✅ 404 : route inconnue gérée | Page 404 affichée |
---

## Anomalies détectées et corrigées pendant la vérification

| # | Anomalie | Gravité | Correctif |
|---|----------|---------|-----------|
| 1 | **Recherche du catalogue de vols inopérante** : le champ était relié à un état inexistant (`destination`), la saisie ne filtrait jamais. | Bloquante (fonction principale du catalogue) | État `query` contrôlé, filtre appliqué dès la frappe (destination, ville de départ, n° de vol, compagnie) + bouton « Réinitialiser les filtres ». |
| 2 | **Montants absents du tableau de bord client** : l'historique affichait type, détail, date et statut, mais pas le prix ; la carte « prochain voyage » n'affichait pas non plus le montant. | Majeure (information financière) | Colonne « Montant » ajoutée à l'historique, montant ajouté sur la carte du prochain voyage. |
| 3 | **Barre de recherche globale factice** dans l'en-tête du tableau de bord (saisie sans aucun effet) et **cloche de notifications factice** (badge rouge permanent, aucun comportement). | Moyenne (incohérence de design, promesse non tenue) | Supprimées ; remplacées par un fil d'ariane de section (« Administration » / « Espace voyageur ») reflétant la page courante. |
| 4 | **Compteur de résultats mal accordé** et sans contexte de filtre (« 5 vol(s) correspondent à votre recherche »). | Mineure (qualité rédactionnelle) | « 5 vols disponibles » / « 1 vol disponible », avec mention « avec vos filtres » le cas échéant. |

Les trois premières anomalies n'auraient pas été décelables par une simple vérification
d'API : elles ont été trouvées en agissant réellement dans l'interface.

## Points vérifiés côté serveur (au-delà de l'affichage)

- **Prix recalculés côté serveur** : une réservation créée avec un `total` falsifié (1 €)
  est recalculée à partir du prix réel du vol et des options (bagage 50 €, assurance 30 €)
  par voyageur ; le statut `confirmed` injecté par le client est ramené à `pending`.
- **Autorisations** : un client reçoit `403` sur les routes d'administration ; un
  administrateur peut consulter l'espace client (règle `allowedRoles`) ; `/admin/*`
  sans session redirige vers la connexion, avec session client vers `/unauthorized`.
- **Erreurs homogènes** : toutes les réponses d'erreur sont au format `{ message }`
  (404 vol/séjour/réservation, 400 validation, 401 authentification).
- **Séjours indisponibles** : invisibles côté client, présents côté administration.
- **Traçabilité** : chaque réservation reçoit une référence unique `SMF-XXXXXX`.

## Couverture

| Domaine | Étapes | Statut |
|---------|--------|--------|
| Parcours public et authentification | 1 → 8 | ✅ |
| Espace client (dashboard, catalogues, tunnel, voyages, profil) | 9 → 31 | ✅ |
| Sécurité et rôle | 32 → 35, 52 | ✅ |
| Administration (vols, séjours, réservations, clients, finances, paramètres) | 36 → 51 | ✅ |
| Route inconnue | 53 | ✅ |

## Rejouer la vérification

```bash
npm run mock        # terminal 1 — API de démonstration sur :5000
npm run dev         # terminal 2 — application sur :5173
node --import ./.verify/setup.mjs .verify/walkthrough.mjs   # → 53/53
```

Le harnais (`.verify/`) est volontairement exclu du dépôt : il dépend de `jsdom` et
de `@testing-library/*` installés en dépendances de développement locales. Pour
l'utiliser sur une autre machine : `npm i -D jsdom @testing-library/react @testing-library/dom`.
