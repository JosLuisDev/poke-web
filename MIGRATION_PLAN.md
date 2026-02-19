# 🚀 poke-web — Migration Plan

> **Based on:** `DOCUMENTATION.md` audit (2026-02-18)  
> **Target Stack:** React 19 · TypeScript (strict) · Vite · Tailwind CSS · Vitest  
> **Strategy:** In-place migration — preserve existing logic, modernize incrementally

---

## Phase Overview

```
Phase 1 → Scaffold Vite + TS project
Phase 2 → Define TypeScript interfaces
Phase 3 → Migrate & fix service layer (AP-01, AP-02, AP-08)
Phase 4 → Migrate components to .tsx (AP-03 to AP-13)
Phase 5 → UI Redesign (dark mode, modern design system)
Phase 6 → Testing with Vitest
```

---

## Phase 1 — Vite + React + TypeScript Initialization

### 1.1 Scaffold the new project in-place

> Run from the **parent** directory of `poke-web` to avoid conflicts.

```bash
# Step 1: Scaffold into a temp folder
npx create-vite@latest poke-web-next --template react-ts

# Step 2: Copy src/ and public/ into the existing poke-web folder after review
# (or migrate file by file into the existing repo)
```

### 1.2 Install dependencies

```bash
npm install
npm install -D tailwindcss @tailwindcss/vite
npm install @tanstack/react-query axios
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
```

### 1.3 Configure Tailwind CSS (Vite plugin approach)

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

```css
/* src/index.css */
@import "tailwindcss";
```

### 1.4 Configure TypeScript strict mode

```json
// tsconfig.json (key options)
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true
  }
}
```

### 1.5 Configure Vitest

```ts
// vite.config.ts (add test block)
test: {
  globals: true,
  environment: 'jsdom',
  setupFiles: './src/setupTests.ts',
}
```

### 1.6 Environment variable for API base URL

```bash
# .env
VITE_POKEAPI_BASE_URL=https://pokeapi.co/api/v2/pokemon/
```

---

## Phase 2 — TypeScript Interfaces for PokéAPI

> Based on the data fields identified in `DOCUMENTATION.md` Section 2.

### 2.1 File: `src/types/pokemon.ts`

```ts
// ─── Sprite ────────────────────────────────────────────────────────────────
export interface PokemonSprites {
  front_default: string | null;
  front_shiny: string | null;
}

// ─── Type ──────────────────────────────────────────────────────────────────
export interface PokemonTypeSlot {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

// ─── Ability ───────────────────────────────────────────────────────────────
export interface PokemonAbilitySlot {
  is_hidden: boolean;
  slot: number;
  ability: {
    name: string;
    url: string;
  };
}

// ─── Full Pokémon Detail ───────────────────────────────────────────────────
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: PokemonSprites;
  types: PokemonTypeSlot[];
  abilities: PokemonAbilitySlot[];
}

// ─── Paginated List ────────────────────────────────────────────────────────
export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}
```

### 2.2 File: `src/types/ui.ts`

```ts
// Type color map — strongly typed keys
export type PokemonTypeName =
  | 'bug' | 'dark' | 'dragon' | 'electric' | 'fairy'
  | 'fighting' | 'fire' | 'flying' | 'ghost' | 'grass'
  | 'ground' | 'ice' | 'normal' | 'poison' | 'psychic'
  | 'rock' | 'steel' | 'water';

export type TypeColorMap = Record<PokemonTypeName, string>;
```

---

## Phase 3 — Service Layer Migration

### 3.1 Fix AP-01 & AP-02 — Proper async/await + error handling

**Before (anti-pattern):**
```js
export async function getAllPokemon(url) {
    return new Promise((resolve, reject) => {  // ❌ redundant wrapper, reject never called
        fetch(url).then(res => res.json()).then(data => { resolve(data); })
    })
}
```

**After (clean TypeScript):**
```ts
// src/services/pokemon.ts
import type { Pokemon, PokemonListResponse } from '../types/pokemon';

const BASE_URL = import.meta.env.VITE_POKEAPI_BASE_URL as string; // Fix AP-08

export async function getAllPokemon(url: string): Promise<PokemonListResponse> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokémon list: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<PokemonListResponse>;
}

export async function getPokemon(url: string): Promise<Pokemon> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch Pokémon detail: ${response.status} ${response.statusText}`);
  }
  return response.json() as Promise<Pokemon>;
}
```

### 3.2 Fix AP-08 — Remove hardcoded URL from component

```ts
// App.tsx — use env variable instead
const initialUrl = import.meta.env.VITE_POKEAPI_BASE_URL;
```

---

## Phase 4 — Component Migration Strategy

### Rename order (incremental, safest first)

| Step | File | Action |
|---|---|---|
| 1 | `helper/tipoColor.js` → `tipoColor.ts` | Fix AP-04, AP-11 |
| 2 | `components/Barra/Barra.js` → `Barra.tsx` | Simple, no props |
| 3 | `components/TablaPokemon/TablaPokemon.js` → `.tsx` | Add `Pokemon` interface |
| 4 | `components/ModalPokemon/ModalPokemon.js` → `.tsx` | Fix AP-04, AP-05, AP-06 |
| 5 | `services/pokemon.js` → `pokemon.ts` | Fix AP-01, AP-02 |
| 6 | `App.js` → `App.tsx` | Fix AP-03, AP-05, AP-08, AP-09, AP-10 |
| 7 | `index.js` → `main.tsx` | Fix AP-13, use `createRoot` |

### Fix AP-04 — Consolidate color logic into `tipoColor.ts`

```ts
// src/helper/tipoColor.ts
import type { TypeColorMap } from '../types/ui';

export const TYPE_COLORS: TypeColorMap = {
  bug: '#729f3f',
  dark: '#707070',
  dragon: '#53a4cf',
  electric: '#eed535',
  fairy: '#fdb9e9',
  fighting: '#d56723',
  fire: '#fd7d24',
  flying: '#3dc7ef',
  ghost: '#7b62a3',
  grass: '#9bcc50',
  ground: '#f7de3f',
  ice: '#51c4e7',
  normal: '#a4acaf',
  poison: '#b97fc9',
  psychic: '#f366b9',  // Fix AP-04: was "pyschic"
  rock: '#a38c21',
  steel: '#9eb7b8',    // Fix AP-11: was '#9eb7b' (5 digits)
  water: '#4592c4',
};

export const getTypeColor = (typeName: string): string =>
  TYPE_COLORS[typeName as keyof TypeColorMap] ?? TYPE_COLORS.normal;
```

> `ModalPokemon.tsx` will import `getTypeColor` and delete its internal `switch` statement.

### Fix AP-05 & AP-06 — Correct `key` props

```tsx
// Use pokemon.id as key — stable, unique
{infoPokemon.map((pokemon) => (
  <TablaPokemon key={pokemon.id} pokemon={pokemon} openModal={openModal} />
))}

// Use type.slot as key — provided by API, stable
{pokemon.types.map((typeSlot) => (
  <TypeBadge key={typeSlot.slot} typeName={typeSlot.type.name} />
))}

// Use ability.slot as key
{pokemon.abilities.map((abilitySlot) => (
  <li key={abilitySlot.slot}>{abilitySlot.ability.name}</li>
))}
```

### Fix AP-03 — Remove all `console.log` calls

All `console.log` statements in `App.js` (line 68) and `ModalPokemon.js` (line 86) will be deleted during `.tsx` migration.

### Fix AP-09 — Consistent spacing

All `useState` declarations will follow the `const [value, setValue]` pattern with consistent spacing.

### Fix AP-10 — Typo in className

```tsx
// Before
className="... alig-items-center ..."
// After
className="... items-center ..."  // Tailwind equivalent
```

### Fix AP-13 — Service Worker

```tsx
// main.tsx — remove service worker registration entirely
// The CRA serviceWorker.js file will be deleted
```

### Fix AP-12 — Replace broken test

```ts
// src/App.test.tsx — replace CRA boilerplate with a real smoke test
import { render, screen } from '@testing-library/react';
import App from './App';

vi.mock('./services/pokemon', () => ({
  getAllPokemon: vi.fn().mockResolvedValue({
    count: 1,
    next: null,
    previous: null,
    results: [{ name: 'bulbasaur', url: 'https://pokeapi.co/api/v2/pokemon/1/' }],
  }),
  getPokemon: vi.fn().mockResolvedValue({
    id: 1, name: 'bulbasaur', height: 7, weight: 69, base_experience: 64,
    sprites: { front_default: 'https://example.com/bulbasaur.png', front_shiny: null },
    types: [{ slot: 1, type: { name: 'grass', url: '' } }],
    abilities: [{ slot: 1, is_hidden: false, ability: { name: 'overgrow', url: '' } }],
  }),
}));

test('renders the Pokémon table after loading', async () => {
  render(<App />);
  expect(await screen.findByText('bulbasaur')).toBeInTheDocument();
});
```

---

## Phase 5 — UI Redesign Proposal

### Design System Principles

| Principle | Implementation |
|---|---|
| **Dark mode by default** | `bg-gray-950` base, `text-gray-100` body text |
| **Modern typography** | `Inter` from Google Fonts — clean, highly legible |
| **Generous spacing** | Tailwind `p-6`, `gap-4`, `py-8` — breathable layouts |
| **Vibrant accents** | Pokémon type colors as accent tokens |
| **Micro-animations** | `transition-all duration-200`, `hover:scale-105` on cards |
| **Skeleton loaders** | Replace `<h1>Loading...</h1>` with animated skeleton rows |
| **Accessible** | ARIA labels on buttons, `alt` text on all images, focus rings |

### Component Redesign Map

#### `Barra.tsx` → `Navbar`
```
Current: Reactstrap <Navbar color="danger">
New:     Sticky glassmorphism bar
         - backdrop-blur-md bg-gray-900/80
         - Logo with Pokéball SVG icon
         - Search input (future feature placeholder)
```

#### `App.tsx` → Layout
```
Current: Plain <Table> with Previous/Next buttons
New:     - Responsive CSS Grid card layout (not a table)
         - Pagination bar with page indicator ("Page 1 of 64")
         - Skeleton card grid during loading
         - Error boundary with retry button
```

#### `TablaPokemon.tsx` → `PokemonCard.tsx`
```
Current: <tr> with image, name, "See more" button
New:     Glassmorphism card
         - Pokémon sprite centered with drop-shadow
         - Name in bold Inter
         - Type badges (color-coded pills)
         - Hover: scale-105 + glow effect
         - onClick opens modal
```

#### `ModalPokemon.tsx` → `PokemonDetailModal.tsx`
```
Current: Reactstrap <Modal> with card inside
New:     Full-screen overlay modal
         - Dark background with Pokémon type gradient header
         - Stats section: Height · Weight · Base XP
         - Type badges using getTypeColor()
         - Abilities list with numbered pills
         - Smooth enter/exit animation (CSS transition)
         - Close button with X icon (accessible)
```

### Color Palette

```css
/* Design tokens */
--color-bg-base:      #030712;  /* gray-950 */
--color-bg-surface:   #111827;  /* gray-900 */
--color-bg-elevated:  #1f2937;  /* gray-800 */
--color-text-primary: #f9fafb;  /* gray-50  */
--color-text-muted:   #9ca3af;  /* gray-400 */
--color-accent:       #ef4444;  /* red-500 — Pokéball red */
--color-border:       #374151;  /* gray-700 */
```

### Typography

```html
<!-- index.html -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
```

```css
/* index.css */
body { font-family: 'Inter', sans-serif; }
```

---

## Phase 6 — Anti-Pattern Fix Summary

| ID | Severity | Fix Phase | Strategy |
|---|---|---|---|
| AP-01 | 🔴 | Phase 3 | Rewrite service with `async/await`, remove `Promise` wrapper |
| AP-02 | 🔴 | Phase 3 | Add `response.ok` check + `throw Error` in service; `try/catch` in `App.tsx` |
| AP-03 | 🔴 | Phase 4 | Delete all `console.log` during `.tsx` migration |
| AP-04 | 🟡 | Phase 4 | Delete `switch` in `ModalPokemon`, import `getTypeColor` from `tipoColor.ts` |
| AP-05 | 🟡 | Phase 4 | Replace index keys with `pokemon.id`, `typeSlot.slot`, `abilitySlot.slot` |
| AP-06 | 🟡 | Phase 4 | Add `key` to all mapped JSX elements |
| AP-07 | 🟡 | Phase 4 | Add TypeScript interfaces; destructure props at function signature |
| AP-08 | 🟡 | Phase 3 | Move base URL to `.env` as `VITE_POKEAPI_BASE_URL` |
| AP-09 | 🟢 | Phase 4 | Enforce consistent `const [x, setX]` spacing via ESLint |
| AP-10 | 🟢 | Phase 5 | Replace Bootstrap classes with Tailwind equivalents |
| AP-11 | 🟢 | Phase 4 | Fix `steel` hex to `#9eb7b8` and `psychic` spelling |
| AP-12 | 🟢 | Phase 6 | Replace boilerplate test with real mocked API smoke test |
| AP-13 | 🟢 | Phase 4 | Remove `serviceWorker.register()` and delete `serviceWorker.js` |

---

## Dependency Delta

### Remove
```
react-scripts, reactstrap, bootstrap (v4)
@testing-library/react@9, @testing-library/jest-dom@4, @testing-library/user-event@7
```

### Add
```
vite, @vitejs/plugin-react
tailwindcss, @tailwindcss/vite
typescript, @types/react, @types/react-dom
vitest, @testing-library/react@16, @testing-library/jest-dom@6, @testing-library/user-event@14
jsdom
```

---

## Risk Assessment

| Risk | Likelihood | Mitigation |
|---|---|---|
| Breaking changes in React 19 (`ReactDOM.render` removed) | High | Use `createRoot` in `main.tsx` |
| Reactstrap components have no direct Tailwind equivalent | Medium | Rebuild UI components from scratch in Phase 5 |
| PokéAPI shape changes between pages | Low | TypeScript interfaces will surface mismatches at compile time |
| Service worker cache serving stale CRA build | Low | Delete `serviceWorker.js`, clear browser cache |
| Node.js v24 OpenSSL incompatibility with Webpack/CRA | **Already occurring** | Resolved by migrating to Vite (no Webpack) |

> **Note:** The `ERR_OSSL_EVP_UNSUPPORTED` error you encountered with `npm start` is caused by Node.js v24 using OpenSSL 3, which is incompatible with the Webpack version bundled in `react-scripts@3`. Migrating to Vite completely resolves this without any workarounds.
