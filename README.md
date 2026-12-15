# Kerasma Studio

Site de Kerasma Studio, studio de design web pour cafés, bars et restaurants. « Get found. Get full. »

React 19 + Vite + Tailwind 4. One-page centrée sur l'offre de maquette gratuite.

## Lancer en local

```bash
npm install
npm run dev
```

Version finale : `npm run build` puis `npm run preview` (le dossier `dist/` ne s'ouvre pas en double-cliquant sur `index.html`).

## Mise en ligne (GitHub Pages)

La branche `gh-pages` contient le site compilé (`dist/`). À faire une seule fois : Settings > Pages > Source : **Deploy from a branch**, branche `gh-pages`, dossier `/ (root)`.

Pour republier après une modification : `npm run build`, puis pousser le contenu de `dist/` sur `gh-pages`.

## Formulaire (Formspree)

Tant que l'identifiant Formspree n'est pas renseigné, le formulaire indique clairement que les demandes en ligne ne sont pas encore branchées et propose un email pré-rempli. Il ne simule jamais un envoi.

- En local : copier `.env.example` en `.env` et remplir `VITE_FORMSPREE_ID`
- Pour GitHub Pages : l'identifiant est intégré au build, donc remplir `.env` avant `npm run build`, puis republier `gh-pages`

## Avant le lancement officiel

- `index.html` : remplacer les URLs `https://example.com` (commentaire `DEPLOY STEP`) par l'adresse finale
- `src/content.ts` : remplacer le lien Instagram

## Images

Les photos (cafés, plats, bar, devanture) sont générées par IA pour des établissements fictifs, présentés comme des concepts sur le site.
