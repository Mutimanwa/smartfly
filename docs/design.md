# Alignement du design sur les maquettes

Référence : les 20 maquettes 1440 px du dossier `maquette/`
(accueil, dashboards, catalogues, tunnel, admin, finances, paramètres).
Elles constituent la source de vérité du design ; le code s'y aligne, l'inverse
n'est jamais vrai.

## Charte relevée sur les maquettes

| Élément | Valeur |
|---|---|
| Indigo principal | `#3B4FE4` — **couleur unique du produit** : navigation, boutons, sections sombres, accents |
| Indigo hover | `#2A3BC2` |
| Lavande | `#EEF0FF` (fonds doux, badge « En attente », carte « Réserver ») |
| ~~Navy `#0B1E33`~~ | **retiré** — remplacé par l'indigo partout |
| ~~Or `#8B7343`~~ | **retiré** — aucune couleur dorée dans le produit |
| Cartes | fond blanc, rayon ~16 px, bordure très légère, ombre douce |
| Libellés | petites capitales, interlettrage large, gris `#94A3B8` |
| Police | **Poppins uniquement** (400 à 700), y compris dans les champs de formulaire |
| Titres de page | violets dans l'en-tête (« Administration », « Bonjour, Julien ! ») |
| Boutons | pilule/arrondi, indigo plein, ombre colorée |

## Inventaire des 20 maquettes

| Maquette | Écran correspondant | État |
|---|---|---|
| `Desktop - 1.png` | Accueil (hero, destinations, privilèges, services, avis) | aligné |
| `SIng-up.png` | Connexion / inscription (panneau photo + formulaire) | aligné |
| `Dashboard (1).png` | Tableau de bord client | aligné |
| `vols disponible.png` | Catalogue de vols (filtres, cartes de vol) | aligné |
| `Mes séjours.png` | Séjours client + documents rapides | partiel (pas de documents) |
| `Reservation.png` | Tunnel étape 1 — voyageurs, options, récap vol | aligné |
| `Paiement.png` | Tunnel étape 2 — moyens de paiement, récap | aligné |
| `Confirmation.png` | Tunnel étape 3 — confirmation + référence | aligné |
| `Mes voyage.png` | Mes voyages (cartes photo, statut du voyage en cours) | partiel (pas de photos) |
| `Détail du voyage.png` | Détail dossier (hero, vol, hôtel, planning) | partiel (pas de planning) |
| `Paramettre.png` | Profil client (identité, sécurité, notifications, facturation) | partiel (2FA, cartes absents) |
| `Dashboard admin.png` | Dashboard admin (KPI, courbe, vols critiques, VIP) | aligné |
| `Vols.png` | Administration des vols | aligné |
| `Vols (1).png` | Formulaire d'ajout de vol | aligné |
| `Séjours.png` | Administration des séjours (cartes, note, statut) | aligné |
| `Séjours Ajouter.png` | Formulaire d'ajout de séjour | aligné |
| `Clients.png` | Gestion des clients (fidélité, dépenses) | partiel (pas de fidélité) |
| `Finances.png` | Gestion des finances (mini-barres KPI, transactions) | partiel (mini-barres absents) |
| `Parametre.png` | Profil administrateur | aligné |
| `Réservation.png` | Gestion des réservations (KPI, filtres pilule) | aligné |

## Échelle de graisse

Poppins paraît nettement plus gras que la plupart des sans-serif : à 900, un titre
devient massif et un petit libellé en capitales devient illisible. La graisse est
donc plafonnée à **700**, et l'échelle réelle est remappée dans `src/index.css` :

| Classe Tailwind | Graisse réelle | Usage |
|---|---|---|
| `font-medium` | **400** | libellés, navigation, textes courants |
| `font-semibold` | **500** | texte secondaire appuyé |
| `font-bold` | **600** | boutons, labels, en-têtes de tableau |
| `font-black` | **700** | titres uniquement — jamais au-delà |

Trois règles associées :

1. **Jamais de `font-black` sur un texte en capitales.** Les badges, en-têtes de
   tableau et micro-libellés utilisent `font-bold` + `tracking-wide` : le gras
   cumulé aux majuscules et à l'interlettrage rendait les libellés pâteux.
2. **Les paragraphes restent en graisse 400.** Un paragraphe gris en `semibold`
   (ancien 600) pesait plus lourd qu'un titre utile.
3. **Google Fonts ne charge que 400, 500, 600 et 700.** Charger 800 et 900 était
   inutile puisqu'ils ne sont plus produits par le CSS.

## Une seule famille de bleu

Le produit n'utilise qu'**un seul bleu**, l'indigo `#3B4FE4`. Les anciennes
palettes ont été supprimées du code et des tokens :

| Ancienne couleur | Où elle était | Remplacée par |
|---|---|---|
| Navy `#0B1E33` | barre de navigation publique, pieds de page, cartes sombres, dégradés sur photo | indigo `brand` |
| Or `#8B7343` / `#C5A880` | boutons de l'accueil (« S'inscrire », « Commencer l'aventure »), sous-titre de la sidebar, badges administrateur | indigo `brand` |
| Variantes `gold` de `Button`/`Badge`, variante `navy` de `Card` | composants | **supprimées** (plus de couleur disponible par erreur) |

Résultat : 12 écrans vérifiés (public, auth, administration), **0 occurrence** de
`navy` ou `gold` dans le HTML rendu.

## Corrections appliquées

| # | Écart constaté | Correction |
|---|---|---|
| 1 | En-tête de section en gris sur deux lignes | Titre **violet 20 px** : « Bonjour, <prénom> ! » côté client, « Administration » côté admin ; sous-titre discret à côté |
| 2 | Badge « En attente » orange/ambre | Badge **lavande à texte violet**, conforme aux maquettes ; l'orange reste réservé aux alertes (vol retardé) |
| 3 | Pas d'action principale en bas de sidebar | Carte **lavande avec icône +** : « Réserver un vol » (client) / « Nouveau dossier » (admin) |
| 4 | Toutes les cartes KPI blanches | **Première carte en pleine couleur** avec motif d'icône, comme dans les deux dashboards |
| 5 | Icône `Map` pour « Mon profil » | `CircleUser`, cohérent avec l'icône personne de la maquette |
| 6 | Aucun repère de confiance au paiement | Panneaux **« Besoin d'aide ? »** et note **SSL 256 bits** en vert |
| 7 | Tunnel : simple texte « Étape 1 · Voyageurs » / « Étape 2 · Paiement » | Composant `CheckoutSteps` : **cercle coché → 2 → 3** avec traits de liaison, présent sur les 3 écrans, comme les maquettes |

## Conventions à respecter pour toute nouvelle page

- **Une seule couleur d'accent : `brand`.** Ne jamais introduire de seconde
  palette (pas de navy, pas d'or, pas de teinte « premium » séparée).
- Ne jamais coder une couleur en dur : utiliser les tokens de `src/index.css`
  (`brand`, `brand-hover`, `brand-light`, `status-*`).
- Un seul titre de page : `PageHeader` dans le contenu ; l'en-tête de
  `DashboardLayout` porte la salutation ou le nom de la section, pas le titre.
- Statuts : `success` (confirmé), `warning` (en attente, lavande),
  `danger` (annulé/retard).
- Illustrations et photos : les maquettes utilisent de vraies images de
  destinations. Les cartes de séjour affichent déjà une image ; pour les vols et
  les voyages, préférer une image de destination à un aplat de couleur.
- Icônes uniquement via `lucide-react` — jamais d'emoji.

## Fonctions des maquettes sans équivalent côté API

Les maquettes montrent des fonctions que le backend n'expose pas encore. Les
dessiner sans les brancher reviendrait à reproduire les faux contrôles supprimés
pendant la vérification (voir `VERIFICATION.md`). Elles sont donc documentées ici
comme travail futur :

| Élément de maquette | Écrans |
|---|---|
| Programmes de fidélité (VIP / Gold / Silver / Bronze) | Clients, profil |
| Mini-barres de variation dans les KPI | Finances, Clients |
| Statut tridimensionnel des séjours (Disponible / Limité / Complet) | Séjours admin |
| Note moyenne et catégorie des séjours | Séjours admin |
| Documents de voyage téléchargeables (passeport, vouchers) | Mes séjours, détail |
| Planning quotidien, météo, taux de change | Détail du voyage |
| 2FA, cartes bancaires enregistrées | Profil |
| Photos de destinations (fichiers absents du dépôt) | Accueil, voyages, séjours |

## Écarts assumés (non corrigés)

| Écart | Raison |
|---|---|
| Photos de destinations | Le dépôt ne contient pas les images sources ; les maquettes les stockent hors du versionnement. Les cartes conservent leurs aplats et icônes. |
| Recherche globale, cloche, aide | Ces éléments des maquettes n'ont aucun comportement défini (voir `VERIFICATION.md`). Ils ne sont pas réintroduits tant que la fonction n'existe pas côté API. |
| Barre de recherche du dashboard client | La maquette propose des champs Départ/Destination/Date ; l'application renvoie vers les catalogues, qui portent les filtres réels. |

## Vérifier l'alignement

```bash
npm run dev                 # puis comparer avec les PNG de maquette/
npm run lint && npm run build
node --import ./.verify/setup.mjs .verify/walkthrough.mjs   # 53/53
```

Les maquettes restent hors du versionnement (`.gitignore` : `maquette`), mais sont
récupérables depuis l'historique Git :

```bash
git checkout <commit> -- maquette
```
