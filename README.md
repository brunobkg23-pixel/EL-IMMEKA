# EL IMMEKA — Site Vitrine & Solutions B2B

Site professionnel moderne **réactif, sécurisé et performant** pour les solutions informatiques critiques.

## ✨ Caractéristiques

- ✅ **React 18** + **TypeScript** (mode strict)
- ✅ **Vite** comme bundler ultra-rapide
- ✅ **Tailwind CSS** + **Framer Motion** pour animations fluides
- ✅ **React Hook Form** + **Zod** pour validation de formulaires sécurisée
- ✅ **React Query** pour gestion des données et caching
- ✅ **React Router v6** pour navigation SPA
- ✅ **DOMPurify** pour sanitization XSS
- ✅ **Rate limiting** côté client (anti-spam)
- ✅ **ESLint + Prettier** pour code de qualité
- ✅ **Error Boundary** pour gestion des erreurs
- ✅ **Fully Responsive** — Mobile first design
- ✅ **Accessible** — WCAG 2.1 compliant
- ✅ **Performance** — Code splitting, lazy loading

## 📁 Structure du projet

```
src/
├── components/
│   ├── ui/                      # Design system réutilisable
│   │   ├── Button.tsx           # Bouton avec variantes
│   │   ├── Input.tsx            # Input avec gestion erreur
│   │   ├── Card.tsx             # Card générique
│   │   ├── Icon.tsx             # Icônes SVG inline
│   │   ├── Skeleton.tsx          # Placeholder de chargement
│   │   └── ErrorBoundary.tsx    # Error boundary
│   ├── layout/
│   │   ├── Header.tsx           # Header responsive
│   │   ├── Footer.tsx           # Footer avec infos
│   │   └── Layout.tsx           # Layout wrapper
│   ├── forms/
│   │   └── ContactForm.tsx      # Formulaire contact sécurisé
│   └── sections/
│       ├── Hero.tsx             # Hero section
│       ├── ServicesGrid.tsx     # Grille des services
│       ├── KeyStats.tsx         # Chiffres clés animés
│       ├── TestimonialsSection.tsx  # Témoignages clients
│       └── CTASection.tsx       # Call-to-action final
├── pages/
│   ├── Home.tsx                 # Accueil
│   ├── Services.tsx             # Services détaillés
│   ├── Portfolio.tsx            # Portfolio/projets
│   ├── About.tsx                # À propos
│   └── Contact.tsx              # Formulaire de contact
├── hooks/
│   └── useFetch.ts              # Hook React Query
├── services/
│   └── api.ts                   # Service API (axios)
├── utils/
│   ├── validators.ts            # Zod schemas + sanitization
│   └── animations.ts            # Framer Motion variants
├── types/
│   └── index.ts                 # Types TypeScript partagés
├── constants/
│   ├── company.ts               # Infos entreprise
│   ├── navigation.ts            # Routes menu
│   ├── services.ts              # Données services
│   ├── projects.ts              # Projets portfolio
│   └── testimonials.ts          # Témoignages clients
├── App.tsx                      # Router principal
├── main.tsx                     # Entry point
├── index.css                    # Tailwind + global styles
└── App.css                      # App-specific styles
```

## 🚀 Démarrage rapide

### Installation

```bash
cd el-immeka-website
npm install --legacy-peer-deps
```

### Développement

```bash
npm run dev
# → Ouvre http://localhost:5173/
```

### Build

```bash
npm run build
```

### Lint & Format

```bash
npm run lint
npm run format
npm run type-check
```

## 🔒 Sécurité

- **Validation Zod** : Schemas strictes pour tous les formulaires
- **DOMPurify** : Sanitization contre XSS
- **Rate Limiting** : Max 3 soumissions/minute par formulaire
- **TypeScript Strict** : Mode complet avec checks avancés
- **Error Boundaries** : Capture runtime errors

## 📱 Pages

- **Accueil** : Hero + Services + Stats + Témoignages + CTA
- **Services** : Détail des 5 domaines d'expertise
- **Portfolio** : Grille de projets
- **À propos** : Informations entreprise
- **Contact** : Formulaire sécurisé + Coordonnées

## 🎨 Design System

**Couleurs** : Bleu professionnel (#1e40af) + Blanc + Gris

**Composants** : Button, Input, Card, Icon, Skeleton, PageLoader, ErrorBoundary

## 🎬 Animations

Entrée page, stagger grilles, counters, hover effects — via Framer Motion.

---

**Version** : 1.0.0 | **2026**

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
