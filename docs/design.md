# Alignement du design sur les maquettes

Référence : les 20 maquettes 1440 px du dossier `maquette/`
(accueil, dashboards, catalogues, tunnel, admin, finances, paramètres).
Elles constituent la source de vérité du design ; le code s'y aligne, l'inverse
n'est jamais vrai.

## Charte relevée sur les maquettes

| Élément | Valeur |
|---|---|
| Indigo principal | `#3B4FE4` (boutons, sidebar active, chiffres clés) |
| Lavande | `#EEF0FF` (fonds doux, badge « En attente », carte « Réserver ») |
| Navy | `#0B1E33` (sections sombres de l'accueil, pied de page) |
| Or | `#8B7343` (touches premium) |
| Cartes | fond blanc, rayon ~16 px, bordure très légère, ombre douce |
| Libellés | petites capitales, interlettrage large, gris `#94A3B8` |
| Titres de page | violets dans l'en-tête (« Administration », « Bonjour, Julien ! ») |
| Boutons | pilule/arrondi, indigo plein, ombre colorée |

## Corrections appliquées

| # | Écart constaté | Correction |
|---|---|---|
| 1 | En-tête de section en gris sur deux lignes | Titre **violet 20 px** : « Bonjour, <prénom> ! » côté client, « Administration » côté admin ; sous-titre discret à côté |
| 2 | Badge « En attente » orange/ambre | Badge **lavande à texte violet**, conforme aux maquettes ; l'orange reste réservé aux alertes (vol retardé) |
| 3 | Pas d'action principale en bas de sidebar | Carte **lavande avec icône +** : « Réserver un vol » (client) / « Nouveau dossier » (admin) |
| 4 | Toutes les cartes KPI blanches | **Première carte en pleine couleur** avec motif d'icône, comme dans les deux dashboards |
| 5 | Icône `Map` pour « Mon profil » | `CircleUser`, cohérent avec l'icône personne de la maquette |
| 6 | Aucun repère de confiance au paiement | Panneaux **« Besoin d'aide ? »** et note **SSL 256 bits** en vert |

## Conventions à respecter pour toute nouvelle page

- Ne jamais coder une couleur en dur : utiliser les tokens de `src/index.css`
  (`brand`, `brand-light`, `navy`, `gold`, `status-*`).
- Un seul titre de page : `PageHeader` dans le contenu ; l'en-tête de
  `DashboardLayout` porte la salutation ou le nom de la section, pas le titre.
- Statuts : `success` (confirmé), `warning` (en attente, lavande),
  `danger` (annulé/retard).
- Illustrations et photos : les maquettes utilisent de vraies images de
  destinations. Les cartes de séjour affichent déjà une image ; pour les vols et
  les voyages, préférer une image de destination à un aplat de couleur.
- Icônes uniquement via `lucide-react` — jamais d'emoji.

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
