# GreenPath 🌿

Maquette interactive d'une application mobile de soin des plantes d'intérieur.
React + Vite. Thème botanique sombre.

## Fonctionnalités de la maquette

- **Jardin** — vue d'ensemble, anneau de santé global, barres d'urgence d'arrosage colorées.
- **Arrosage** — calendrier Jour / Semaine / Mois, synchronisation météo (report automatique en cas de pluie).
- **Pokédex** — collection à débloquer, progression, recherche et filtres par catégorie.
- **Profil** — personnalité végétale calculée selon votre collection + recommandations.
- **Fiche plante** — globe 3D interactif (glisser pour tourner), specs détaillées et fun facts.

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'URL affichée (par défaut http://localhost:5173).

## Build de production

```bash
npm run build
npm run preview
```

## Structure

```
greenpath/
├─ index.html
├─ package.json
├─ vite.config.js
├─ README.md
└─ src/
   ├─ main.jsx
   └─ GreenPath.jsx   ← toute l'application
```

> Maquette de démonstration : les données plantes et la météo sont simulées.
> Pour une version réelle, brancher une API météo et un catalogue d'espèces botaniques.
