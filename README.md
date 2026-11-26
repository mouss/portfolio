# Portfolio — Moussa Diallo, Product Builder IA

Stack : React 18 · TypeScript · Vite · Tailwind CSS 3 · Framer Motion · Lucide React.

## Lancer en local
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # version de production dans /dist
```

## À personnaliser
- `src/config.ts` : ton portrait (PNG détouré dans `public/portrait.png`), email, LinkedIn, CV.
- `src/data.ts` : projets (texte, tags, lien `link`, et `images` pour remplacer les maquettes générées par de vraies captures) et expertises.
- `src/sections/AboutSection.tsx` : texte « À propos ».

## Mettre en ligne
Vercel ou Netlify : importer le dossier, commande `npm run build`, dossier de sortie `dist`.
