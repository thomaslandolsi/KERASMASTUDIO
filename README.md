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

Le domaine kerasma.studio est relié par le fichier `public/CNAME`, copié dans `dist/` au build. Ne pas le supprimer : sans lui, une publication débranche le domaine.

## Langues

- Anglais à la racine, grec dans `el/` : deux pages, un seul code. L'attribut `lang` de chaque `index.html` choisit la langue
- Textes : `src/content.en.ts` et `src/content.el.ts`, clé pour clé (le build échoue s'il manque une clé en grec)
- Restent en anglais : le slogan, le nom et les maquettes de concepts. Lettres grecques en Manrope (Montserrat et DM Sans n'en ont pas)
- Les demandes envoyées depuis la page grecque portent `language: Greek (EL)` et `[EL]` dans le sujet

## Confidentialité, WhatsApp, délai

- Page de confidentialité : `privacy.html` et `el/privacy.html`, textes dans `src/privacy.content.ts`. Lien sous le bouton du formulaire et dans le pied de page
- WhatsApp : `WHATSAPP_NUMBER` et `WHATSAPP_DISPLAY` dans `src/content.en.ts`, lien sous le formulaire et dans le pied de page. Vides pour l'instant (liens masqués) en attendant un numéro chypriote ; penser aussi à remettre `"telephone"` dans le JSON-LD de `index.html` et `el/index.html`
- Délai annoncé : maquette sous 48 heures, partout (EN et EL)

## Formulaire (Formspree)

Les demandes partent vers Formspree, qui les transmet par email. L'identifiant du formulaire est lu dans `VITE_FORMSPREE_ID` au moment du build (fichier `.env`, jamais commité).

S'il manque, le formulaire indique clairement que les demandes en ligne ne sont pas branchées et propose un email pré-rempli. Il ne simule jamais un envoi.

- En local : copier `.env.example` en `.env` et remplir `VITE_FORMSPREE_ID`
- Pour GitHub Pages : l'identifiant est intégré au build, donc remplir `.env` avant `npm run build`, puis republier `gh-pages`

Provenance : un lien `https://kerasma.studio/?from=ad` ajoute « source: Meta ad » à l'email de la demande. `?from=ad-restaurants` donne « Meta ad (restaurants) », `?from=instagram` donne « instagram ». Voir `src/source.ts`.

## À compléter plus tard

- Domaine (kerasma.studio, en place) : pour en changer, modifier `public/CNAME` et l'adresse dans `index.html` et `el/index.html` (repère `SITE URL`), `public/sitemap.xml` et `public/robots.txt`
- Instagram : `INSTAGRAM_URL` dans `src/content.en.ts` (aucun lien affiché tant qu'il est vide)
- Présentation du fondateur : `FOUNDER` dans `src/content.en.ts`, à traduire aussi dans `src/content.el.ts` (rien d'affiché tant que c'est `null`)

## Images

Les photos (cafés, plats, bar, devanture) sont générées par IA pour des établissements fictifs, présentés comme des concepts sur le site.
