# Frieren — site React multi-pages (Vite + React Router + Tailwind CSS v4, thème de Noël)

```bash
npm install
npm run dev      # développement  → http://localhost:5173
npm run build    # production     → dossier dist/
```

## Pages
Accueil · Histoire · Personnages (+ fiche détaillée) · Magie · Épisodes (suivi de visionnage) ·
Musique · Galerie (filtres + visionneuse) · Fonds d'écran · Citations · Quiz (2 modes) · Livre d'or · À propos

## Structure
- `src/pages/` : une page par route (`App.jsx` déclare le routeur, en mode HashRouter)
- `src/components/` : Navbar, Hero, Marquee, CharCard, Reveal…
- `src/styles.css` : thème Tailwind (couleurs de Noël, animations) · `src/ui.js` : classes partagées
- `src/data/` : tout le contenu (personnages, sorts, quiz, musique, images de la galerie…)
- `src/data/config.js` : renseigne ici tes liens GitHub / LinkedIn / email (page À propos)
- `src/assets/pictures/` : images de la galerie (`thumbs/` miniatures, `full/` HD téléchargeables)

Livre d'or et suivi d'épisodes sont stockés dans le navigateur (localStorage), sans serveur.
