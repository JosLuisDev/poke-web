# 🎨 poke-web — Design Engineer Theme Guide

> **Philosophy:** Slate dark base + Electric/Psychic accent palette. Premium glassmorphism cards. Motion that feels alive, never noisy.

---

## 1. Color Palette — Dark Mode (Slate + Electric)

Inspired by the visual language of **Electric** and **Psychic** Pokémon types: deep slate backgrounds with vibrant neon-electric and soft psychic-pink accents.

### Base Grays (Slate)

| Token | Hex | Tailwind | Usage |
|---|---|---|---|
| `--color-bg-base` | `#0a0e1a` | `slate-950` (custom) | App background |
| `--color-bg-surface` | `#0f172a` | `slate-900` | Card backgrounds |
| `--color-bg-elevated` | `#1e293b` | `slate-800` | Modals, dropdowns |
| `--color-bg-subtle` | `#334155` | `slate-700` | Dividers, input borders |
| `--color-text-primary` | `#f1f5f9` | `slate-100` | Headings, labels |
| `--color-text-secondary` | `#94a3b8` | `slate-400` | Captions, muted info |
| `--color-border` | `#1e293b` | `slate-800` | Card borders |

### Electric Accent (Primary)

| Token | Hex | Tailwind | Usage |
|---|---|---|---|
| `--color-electric-400` | `#facc15` | `yellow-400` | Primary CTA highlight |
| `--color-electric-500` | `#eab308` | `yellow-500` | Button backgrounds |
| `--color-electric-glow` | `rgba(234,179,8,0.25)` | — | Box-shadow glow on hover |

### Psychic Accent (Secondary)

| Token | Hex | Tailwind | Usage |
|---|---|---|---|
| `--color-psychic-400` | `#e879f9` | `fuchsia-400` | Modal headers, badges |
| `--color-psychic-500` | `#d946ef` | `fuchsia-500` | Focus rings, active states |
| `--color-psychic-glow` | `rgba(217,70,239,0.2)` | — | Glow on focus |

### Pokéball Red (Tertiary / Navigation)

| Token | Hex | Tailwind | Usage |
|---|---|---|---|
| `--color-pokeball` | `#ef4444` | `red-500` | Navbar, error states |
| `--color-pokeball-dark` | `#b91c1c` | `red-700` | Navbar hover |

### CSS Custom Properties Block

```css
/* src/index.css — Add inside :root */
:root {
  --color-bg-base:       #0a0e1a;
  --color-bg-surface:    #0f172a;
  --color-bg-elevated:   #1e293b;
  --color-bg-subtle:     #334155;

  --color-text-primary:  #f1f5f9;
  --color-text-secondary: #94a3b8;
  --color-border:        #1e293b;

  --color-electric-400:  #facc15;
  --color-electric-500:  #eab308;
  --color-electric-glow: rgba(234, 179, 8, 0.25);

  --color-psychic-400:   #e879f9;
  --color-psychic-500:   #d946ef;
  --color-psychic-glow:  rgba(217, 70, 239, 0.2);

  --color-pokeball:      #ef4444;
  --color-pokeball-dark: #b91c1c;
}
```

### Tailwind Config Extension

```ts
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      slate: { 950: '#0a0e1a' },
      electric: { 400: '#facc15', 500: '#eab308' },
      psychic:  { 400: '#e879f9', 500: '#d946ef'  },
      pokeball: { DEFAULT: '#ef4444', dark: '#b91c1c' },
    },
  },
},
```

---

## 2. Card Style Guide — Glassmorphism

### Visual Anatomy

```
┌─────────────────────────────────────────────┐  ← border: 1px solid slate-800 + 10% opacity
│                                             │
│   [  Pokémon Sprite — drop-shadow glow  ]   │  ← 120×120px, filter: drop-shadow(electric glow)
│                                             │
│        bulbasaur                            │  ← font-bold, text-slate-100, capitalize
│        ●  grass   ●  poison                 │  ← type badge pills
│                                             │
│        [ See Details  ↗ ]                   │  ← ghost button, electric accent
│                                             │
└─────────────────────────────────────────────┘  ← rounded-2xl
```

### CSS / Tailwind Recipe

```tsx
// PokemonCard.tsx — className breakdown

// Card container
"relative group rounded-2xl border border-slate-800
 bg-slate-900/60 backdrop-blur-md
 p-5 flex flex-col items-center gap-3
 shadow-lg shadow-black/30
 transition-all duration-300 ease-out
 hover:border-yellow-500/40
 hover:shadow-yellow-500/10 hover:shadow-xl
 hover:-translate-y-1 hover:scale-[1.02]
 cursor-pointer"
```

### Glassmorphism Properties

| Property | Value | Purpose |
|---|---|---|
| `background` | `rgba(15, 23, 42, 0.60)` | Translucent slate surface |
| `backdrop-filter` | `blur(12px)` | Background blur (glass effect) |
| `border` | `1px solid rgba(30,41,59,0.8)` | Subtle border definition |
| `box-shadow (idle)` | `0 8px 32px rgba(0,0,0,0.3)` | Depth |
| `box-shadow (hover)` | `0 12px 40px rgba(234,179,8,0.12)` | Electric glow on hover |
| `border-radius` | `16px` / `rounded-2xl` | Soft premium feel |
| `transition` | `all 0.3s ease-out` | Smooth state changes |

### Sprite Glow Effect

```css
/* On hover, the Pokémon sprite gets an electric aura */
.pokemon-sprite {
  filter: drop-shadow(0 0 0px rgba(234,179,8,0));
  transition: filter 0.3s ease-out;
}
.group:hover .pokemon-sprite {
  filter: drop-shadow(0 0 12px rgba(234,179,8,0.6));
}
```

### Type Badge Pills

```tsx
// TypeBadge.tsx
// Renders a small colored pill for each Pokémon type

"inline-flex items-center px-2.5 py-0.5
 rounded-full text-xs font-semibold
 uppercase tracking-wider
 border border-white/10"
// backgroundColor: getTypeColor(typeName) with 80% opacity
// color: white
```

### Skeleton Loader (loading state)

```tsx
// SkeletonCard.tsx — replaces the "Loading..." h1
"rounded-2xl border border-slate-800
 bg-slate-900/60 backdrop-blur-md p-5
 flex flex-col items-center gap-3
 animate-pulse"

// Inner elements use bg-slate-700 rounded blocks:
// - 96×96 circle for sprite
// - 3-line block for name + badges
// - 1 button-shaped block
```

---

## 3. Table → Responsive Card Grid

### Current Structure (to be replaced)

```html
<!-- Current: rigid HTML table -->
<Table striped hover bordered dark size="sm" style={{width:"100%"}}>
  <thead><tr><th>...</th></tr></thead>
  <tbody>
    {infoPokemon.map(p => <TablaPokemon pokemon={p} />)}
  </tbody>
</Table>
```

### Target Structure

```tsx
// App.tsx — new layout
<main className="px-4 py-8 max-w-7xl mx-auto">
  <div className="
    grid
    grid-cols-2          // 2 columns on mobile (≥ 320px)
    sm:grid-cols-3       // 3 columns on tablet (≥ 640px)
    md:grid-cols-4       // 4 columns on desktop (≥ 768px)
    lg:grid-cols-5       // 5 columns on large (≥ 1024px)
    xl:grid-cols-6       // 6 columns on XL (≥ 1280px)
    gap-4
  ">
    {infoPokemon.map(pokemon => (
      <PokemonCard key={pokemon.id} pokemon={pokemon} onClick={openModal} />
    ))}
  </div>
</main>
```

### Breakpoint Reference

| Breakpoint | Screen width | Columns | Card min-width |
|---|---|---|---|
| base (mobile) | ≥ 320px | 2 | ~150px |
| `sm` | ≥ 640px | 3 | ~190px |
| `md` | ≥ 768px | 4 | ~170px |
| `lg` | ≥ 1024px | 5 | ~185px |
| `xl` | ≥ 1280px | 6 | ~195px |

### Pagination Bar (replaces two duplicate button rows)

```tsx
// Single pagination bar — rendered once, below the grid
<footer className="
  flex items-center justify-center gap-4
  py-6 sticky bottom-0
  bg-slate-950/80 backdrop-blur-md
  border-t border-slate-800
">
  <button
    onClick={prev}
    disabled={!prevPageUrl}
    aria-label="Previous page"
    className="
      px-5 py-2 rounded-xl font-semibold text-sm
      border border-slate-700 text-slate-300
      hover:border-yellow-500 hover:text-yellow-400
      disabled:opacity-30 disabled:cursor-not-allowed
      transition-all duration-200
    "
  >
    ← Previous
  </button>

  <span className="text-slate-500 text-sm tabular-nums">
    Page {currentPage} of {totalPages}
  </span>

  <button
    onClick={next}
    disabled={!nextPageUrl}
    aria-label="Next page"
    className="
      px-5 py-2 rounded-xl font-semibold text-sm
      border border-slate-700 text-slate-300
      hover:border-yellow-500 hover:text-yellow-400
      disabled:opacity-30 disabled:cursor-not-allowed
      transition-all duration-200
    "
  >
    Next →
  </button>
</footer>
```

---

## 4. Typography

```html
<!-- index.html — Google Fonts (Inter) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
```

| Role | Class | Weight | Size |
|---|---|---|---|
| App title / H1 | `font-extrabold tracking-tight` | 800 | `text-3xl` |
| Card name | `font-bold capitalize` | 700 | `text-base` |
| Section label | `font-semibold uppercase tracking-wider` | 600 | `text-xs` |
| Body / stat value | `font-medium` | 500 | `text-sm` |
| Muted caption | `font-normal text-slate-400` | 400 | `text-xs` |

---

## 5. Navbar Design

```tsx
// Barra.tsx (rewrite)
<nav className="
  sticky top-0 z-50
  flex items-center justify-between
  px-6 py-3
  bg-slate-950/80 backdrop-blur-md
  border-b border-slate-800
">
  {/* Logo */}
  <div className="flex items-center gap-2">
    <PokéballIcon className="w-6 h-6 text-red-500" />
    <span className="font-extrabold text-white tracking-tight">
      Pokédex
    </span>
  </div>

  {/* Future search placeholder */}
  <div className="text-slate-500 text-xs font-medium">
    {count} Pokémon available
  </div>
</nav>
```

---

## 6. Modal Design

```
┌────────────────────────────────────┐
│  ░░  [Type Gradient Header]  ░░    │  ← bg gradient from type color → slate-900
│         bulbasaur                  │  ← name, capitalize, font-bold text-white
│    ● grass  ● poison               │  ← type badges
├────────────────────────────────────┤
│  [Sprite — centered, large]        │  ← 160×160px sprite with drop-shadow
│                                    │
│  📏 Height   ⚖️ Weight   ⚡ XP     │  ← stat row: icon + value
│                                    │
│  Abilities                         │  ← section label
│  1. overgrow                       │
│  2. chlorophyll (hidden)           │
│                                    │
│               [ Close ]            │  ← ghost button bottom-right
└────────────────────────────────────┘

Animation:
  - Enter: opacity 0 → 1 + translateY(8px) → 0, duration 200ms ease-out
  - Exit:  opacity 1 → 0 + translateY(8px), duration 150ms ease-in
  - Backdrop: bg-black/60 backdrop-blur-sm
```

---

## Summary Checklist

- [ ] Add CSS custom properties to `src/index.css`
- [ ] Extend Tailwind config with custom tokens
- [ ] Add Inter font in `index.html`
- [ ] Build `PokemonCard.tsx` with glassmorphism recipe
- [ ] Build `SkeletonCard.tsx` for loading state
- [ ] Build `TypeBadge.tsx` using `getTypeColor()`
- [ ] Replace `<Table>` + `<TablaPokemon>` with CSS Grid + `<PokemonCard>`
- [ ] Replace dual pagination buttons with single `<PaginationBar>`
- [ ] Rebuild `Barra.tsx` with glassmorphism navbar
- [ ] Rebuild `ModalPokemon.tsx` with type-gradient header + stat layout
