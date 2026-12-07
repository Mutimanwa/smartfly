# Brancher la maquette Figma au projet

Le design de référence est un fichier Figma privé :

- **Nom** : Application de gestion des appels d'offres et soumissions (Copy)
- **Lien** : `https://www.figma.com/design/Xc9ZVYYB241kMMHtbLyOYu`
- **File key** : `Xc9ZVYYB241kMMHtbLyOYu`
- **Frame d'exemple** : `node-id=6-920` (soit `6:920` pour l'API)

Un fichier privé ne peut pas être lu sans **token d'accès personnel** : c'est le seul
« code » nécessaire. Il n'y a rien à installer en plus, rien à héberger, aucun
client secret à générer.

## Option A — Connecter Figma à Arena (recommandé, sans token)

C'est la voie la plus directe : Arena se branche sur votre compte Figma et je peux
lire le fichier directement, sans token ni script.

1. Dans cette conversation, ouvrez le sélecteur d'applications (**Connected apps**).
2. Activez **Figma** (ou « Connecter Figma »), puis autorisez l'accès en lecture.
3. Revenez ici et écrivez simplement « figma connecté ».

Je vérifie alors le branchement, je liste les pages et frames du fichier et je
compare ses tokens de design (couleurs, typographies) avec ceux de l'application.

À savoir : l'application doit être **activée pour cette conversation** (un compte
Figma déjà connecté mais désactivé apparaît comme « non connecté »). Si Figma
n'apparaît pas dans la liste, c'est qu'il n'est pas encore relié à votre compte
Arena — il faut d'abord l'ajouter depuis les réglages d'applications.

## Option B — Token d'accès personnel (si vous préférez le script)

### Générer le token dans Figma

1. Ouvrez Figma, cliquez sur **votre avatar** en haut à droite → **Settings**.
2. Onglet **Security**.
3. Rubrique **Personal access tokens** → **Generate new token**.
4. Donnez-lui un nom explicite (`smartfly-import`), une durée d'expiration courte
   (7 jours suffisent pour un import ponctuel).
5. Portées (scopes) à cocher :

   | Portée | Droits | Nécessaire pour |
   |--------|--------|-----------------|
   | **File content** | Read only | lire les frames, calques, couleurs |
   | **File metadata** | Read only | l'arborescence détaillée des pages |
   | **Dev resources** | Read only | récupérer les liens de ressources de dev (optionnel) |

6. **Copy** : le token n'est affiché qu'une seule fois.

> Le token est lié à **votre compte**, pas au fichier. Il ne fonctionne que si ce
> compte a accès au fichier (propriétaire, éditeur ou invité sur le fichier).

### Déposer le token dans le dépôt

À la racine du dépôt, créez le fichier `.figma-token` :

```bash
echo 'figd_votre_token' > .figma-token
```

Ou passez-le par l'environnement, sans fichier :

```bash
export FIGMA_TOKEN=figd_votre_token
```

Ce fichier est **déjà gitignoré**, et le dossier d'export `figma-export/` aussi.
Un secret ne peut donc pas partir dans un commit.

### Lancer l'import

```bash
npm run figma                  # arborescence + tokens de design
npm run figma -- --tree        # uniquement l'arborescence des frames
npm run figma -- --css         # uniquement les variables CSS (couleurs, typo, ombres)
npm run figma -- --node 6:920  # détail d'une frame précise
```

Résultat dans `figma-export/` :

| Fichier | Contenu | À quoi ça sert |
|---------|---------|----------------|
| `tree.txt` | pages, frames, calques, tailles, textes | comprendre la structure de la maquette |
| `tokens.css` | variables CSS `--figma-*` (couleurs, typographies, ombres) | comparer avec les tokens de `src/index.css` |
| `file.json` | réponse brute de l'API | réutilisable par un autre outil |
| `node-6-920.json` | détail d'une frame | inspecter une carte ou un bouton précis |

### Utiliser le résultat dans le projet

Les tokens de design de l'application vivent dans `src/index.css` (palette brand,
navy, gold, statut, police unique **Poppins**, rayons, ombres). L'import sert à les
**recouper** avec ceux de la maquette :

```bash
npm run figma -- --css
diff <(grep -o '#[0-9A-F]\{6\}' figma-export/tokens.css | sort -u) \
     <(grep -o '#[0-9A-F]\{6\}' src/index.css | sort -u)
```

Si la maquette utilise une couleur ou une police absente de l'application, on
l'ajoute aux tokens existants plutôt que de la coder en dur dans un composant.

## En cas de problème

| Message | Cause | Solution |
|---------|-------|----------|
| `Token Figma manquant` | aucun `.figma-token` ni `FIGMA_TOKEN` | refaire l'étape 1 |
| `403` | token invalide, expiré, ou compte sans accès au fichier | régénérer le token ; vérifier le partage du fichier |
| `404` | mauvais `file key` | vérifier l'URL (voir en-tête) |
| `429` | quota API atteint | patienter quelques minutes |
| `Impossible de joindre https://api.figma.com` | réseau bloqué (certains sandbox, proxys d'entreprise) | lancer le script depuis votre machine |

Le script ne modifie **jamais** l'application : il ne fait que lire l'API Figma et
écrire dans `figma-export/`, un dossier ignoré par Git.

## Alternative sans token

Si vous ne souhaitez pas créer de token : dans Figma, sélectionnez une frame →
clic droit → **Copy/Paste as** → **Copy as code** ou **Copy PNG**, puis déposez le
résultat dans le dépôt. C'est plus manuel, mais cela évite tout secret.
