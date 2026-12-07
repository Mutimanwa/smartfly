#!/usr/bin/env node
/**
 * Export de la maquette Figma vers un format exploitable dans le dépôt.
 *
 * Le fichier Figma est privé : un token d'accès personnel est requis.
 * Il est lu depuis, par ordre de priorité :
 *   1. la variable d'environnement FIGMA_TOKEN
 *   2. le fichier .figma-token (gitignoré, à la racine du dépôt)
 *
 * Usage :
 *   npm run figma                 # arborescence + styles + composants
 *   npm run figma -- --tree      # seulement l'arborescence des frames
 *   npm run figma -- --css       # seulement un CSS de variables (tokens de design)
 *   npm run figma -- --node 6:920  # détail d'une frame précise
 *
 * Sorties dans figma-export/ (gitignoré) :
 *   file.json     réponses brutes de l'API
 *   tree.txt      arborescence lisible des pages, frames et calques
 *   tokens.css    couleurs, typographies et effets sous forme de variables CSS
 *   node-<id>.json détail d'une frame si --node est fourni
 */

import { readFile, writeFile, mkdir } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'

const API = 'https://api.figma.com/v1'

// Fichier ciblé : « Application de gestion des appels d'offres et soumissions (Copy) »
const DEFAULT_FILE_KEY = 'Xc9ZVYYB241kMMHtbLyOYu'

const args = process.argv.slice(2)
const has = (flag) => args.includes(flag)
const valueOf = (flag) => {
  const i = args.indexOf(flag)
  return i !== -1 ? args[i + 1] : undefined
}

const OUT_DIR = path.resolve('figma-export')
const FILE_KEY = valueOf('--file') || process.env.FIGMA_FILE_KEY || DEFAULT_FILE_KEY

const readToken = async () => {
  if (process.env.FIGMA_TOKEN) return process.env.FIGMA_TOKEN.trim()
  try {
    return (await readFile(path.resolve('.figma-token'), 'utf8')).trim()
  } catch {
    return ''
  }
}

const token = await readToken()

if (!token) {
  console.error(`
Token Figma manquant.

1. Ouvrez Figma → votre avatar en haut à droite → Settings → onglet « Security ».
2. Rubrique « Personal access tokens » → « Generate new token ».
   Portées nécessaires : File content → Read only
   (ajoutez File metadata → Read only pour l'arborescence détaillée).
3. Copiez le token (il n'est affiché qu'une seule fois) et collez-le dans le
   fichier .figma-token à la racine du dépôt :

   echo 'figd_votre_token' > .figma-token

   (ou exportez-le : export FIGMA_TOKEN=figd_votre_token)

Le fichier .figma-token et le dossier figma-export/ sont déjà gitignorés :
aucun secret ne peut être committé.
`)
  process.exit(1)
}

const call = async (endpoint) => {
  let res
  try {
    res = await fetch(`${API}${endpoint}`, { headers: { 'X-Figma-Token': token } })
  } catch (cause) {
    const err = new Error(
      `Impossible de joindre ${API} (${cause?.message || 'erreur réseau'}).\n` +
        "Le réseau de cet environnement n'autorise peut-être pas api.figma.com.\n" +
        'SOLUTION : lancez le même script depuis votre machine locale :\n' +
        '  git pull && npm install --no-save && npm run figma'
    )
    err.cause = cause
    throw err
  }
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    const hints = {
      403: "Le token n'a pas accès à ce fichier. Vérifiez qu'il est bien partagé avec votre compte ou que la portée « File content » est activée.",
      404: "Fichier introuvable : vérifiez que l'URL du fichier est correcte et que votre compte y a accès.",
      429: 'Quota de l\'API Figma atteint, réessayez dans quelques minutes.',
    }
    const err = new Error(
      `${res.status} ${res.statusText} — ${body.message || body.err || 'réponse vide'}\n${hints[res.status] || ''}`
    )
    err.status = res.status
    throw err
  }
  return body
}

const round = (n) => Math.round(n * 100) / 100

const hexOf = (c) => {
  const to = (v) => Math.round(v * 255).toString(16).padStart(2, '0')
  return `#${to(c.r)}${to(c.g)}${to(c.b)}`.toUpperCase()
}

const slug = (text, fallback = 'token') =>
  (text || fallback)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || fallback

// ---------- Arborescence lisible ----------
const walk = (node, depth, lines) => {
  if (!node) return
  const size = node.absoluteBoundingBox
    ? ` (${Math.round(node.absoluteBoundingBox.width)}×${Math.round(node.absoluteBoundingBox.height)})`
    : ''
  const type = node.type ? ` [${node.type}]` : ''
  const txt = node.characters ? ` — « ${node.characters.replace(/\s+/g, ' ').slice(0, 70)} »` : ''
  lines.push(`${'  '.repeat(depth)}${node.name}${type}${size}${txt}`)
  for (const child of node.children || []) walk(child, depth + 1, lines)
}

// ---------- Tokens de design → variables CSS ----------
const collectTokens = (document) => {
  const fills = new Map()
  const texts = new Map()
  const effects = new Map()

  const visit = (node) => {
    for (const paint of node.fills || []) {
      if (paint.type === 'SOLID' && paint.visible !== false) {
        const key = hexOf(paint.color)
        if (!fills.has(key)) fills.set(key, paint.opacity ?? 1)
      }
    }
    if (node.type === 'TEXT' && node.style) {
      const s = node.style
      const key = `${s.fontFamily}|${s.fontWeight}|${s.fontSize}|${round(s.lineHeightPx || 0)}`
      if (!texts.has(key)) texts.set(key, s)
    }
    for (const effect of node.effects || []) {
      if (effect.type === 'DROP_SHADOW' && effect.visible !== false) {
        const key = `${effect.offset?.x || 0} ${effect.offset?.y || 0} ${effect.radius} ${hexOf(
          effect.color
        )}`
        if (!effects.has(key)) effects.set(key, effect)
      }
    }
    for (const child of node.children || []) visit(child)
  }
  for (const page of document.children || []) visit(page)
  return { fills, texts, effects }
}

const cssFrom = ({ fills, texts, effects }) => {
  const lines = [
    '/* Généré par `npm run figma -- --css` — ne pas éditer à la main. */',
    ':root {',
    '',
    '  /* Couleurs */',
  ]
  for (const [hex, opacity] of fills) {
    lines.push(`  --figma-${slug(hex)}: ${hex};${opacity < 1 ? ` /* opacité ${opacity} */` : ''}`)
  }
  lines.push('', '  /* Typographies */')
  for (const [key, s] of texts) {
    const name = slug(`${s.fontFamily}-${s.fontWeight}-${s.fontSize}`)
    lines.push(
      `  --figma-font-${name}: ${s.fontWeight} ${s.fontSize}px/${round(s.lineHeightPx || s.fontSize * 1.4)}px "${s.fontFamily}", sans-serif;`
    )
  }
  lines.push('', '  /* Ombres */')
  for (const [key, e] of effects) {
    lines.push(
      `  --figma-shadow-${slug(key.replace(/#/g, ''))}: ${e.offset?.x || 0}px ${e.offset?.y || 0}px ${e.radius}px ${hexOf(e.color)};`
    )
  }
  lines.push('}', '')
  return lines.join('\n')
}

// ---------- Exécution ----------
await mkdir(OUT_DIR, { recursive: true })

try {
  console.log(`Fichier Figma : ${FILE_KEY}`)

  if (has('--node')) {
    const nodeId = valueOf('--node')
    const detail = await call(`/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(nodeId)}`)
    const file = path.join(OUT_DIR, `node-${nodeId.replace(':', '-')}.json`)
    await writeFile(file, JSON.stringify(detail, null, 2))
    const node = detail.nodes?.[nodeId]?.document
    console.log(`Frame ${nodeId} exportée : ${node?.name || 'nom inconnu'} → ${file}`)
    if (node) {
      const lines = []
      walk(node, 0, lines)
      console.log(lines.slice(0, 60).join('\n'))
    }
    process.exit(0)
  }

  const { document, name, lastModified } = await call(`/files/${FILE_KEY}`)
  console.log(`« ${name} » — modifié le ${new Date(lastModified).toLocaleString('fr-FR')}`)

  await writeFile(path.join(OUT_DIR, 'file.json'), JSON.stringify(document, null, 2))

  const lines = []
  for (const page of document.children || []) walk(page, 0, lines)
  await writeFile(path.join(OUT_DIR, 'tree.txt'), lines.join('\n'))

  const tokens = collectTokens(document)
  const css = cssFrom(tokens)
  await writeFile(path.join(OUT_DIR, 'tokens.css'), css)

  console.log('')
  console.log('  Pages :')
  for (const page of document.children || []) {
    const frames = (page.children || []).length
    console.log(`   • ${page.name} (${frames} frame${frames > 1 ? 's' : ''})`)
  }
  console.log('')
  console.log(
    `  Tokens : ${tokens.fills.size} couleurs · ${tokens.texts.size} styles de texte · ${tokens.effects.size} ombres`
  )
  console.log('  Fichiers : figma-export/file.json · tree.txt · tokens.css')
  console.log('')
  console.log('  Astuce : npm run figma -- --node 6:920 pour détailler une frame.')
} catch (err) {
  console.error(`\nÉchec de l'export : ${err.message}`)
  process.exit(1)
}
