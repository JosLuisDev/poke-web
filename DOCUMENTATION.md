# 📋 poke-web — Migration Audit Documentation

> **Generated:** 2026-02-18  
> **Scope:** `package.json` + `/src` folder only  
> **Purpose:** Pre-migration analysis for React 16 → React 19 + TypeScript upgrade

---

## 1. Library Versions

### Runtime Dependencies

| Library | Current Version | Latest Stable | Status |
|---|---|---|---|
| `react` | `^16.14.0` | 19.x | 🔴 Outdated — 3 major versions behind |
| `react-dom` | `^16.14.0` | 19.x | 🔴 Outdated |
| `react-scripts` | `3.4.3` | Deprecated (→ Vite) | 🔴 CRA is unmaintained |
| `bootstrap` | `^4.5.3` | 5.x | 🟡 One major version behind |
| `reactstrap` | `^8.6.0` | 9.x | 🟡 Tied to Bootstrap 4 |

### Dev / Testing Dependencies

| Library | Current Version | Latest Stable | Status |
|---|---|---|---|
| `@testing-library/react` | `^9.5.0` | 16.x | 🔴 Severely outdated |
| `@testing-library/jest-dom` | `^4.2.4` | 6.x | 🔴 Outdated |
| `@testing-library/user-event` | `^7.2.1` | 14.x | 🔴 Outdated |

### Missing from Stack (Target)

| Tool | Reason Needed |
|---|---|
| `typescript` | Strict typing, safer refactors |
| `vite` | Replace CRA — faster builds, modern tooling |
| `vitest` | Replace Jest — native Vite integration |
| `eslint` + `@typescript-eslint` | Linting for TS |

---

## 2. How PokéAPI Requests Are Handled

### Base URL

```
https://pokeapi.co/api/v2/pokemon/
```

### Request Flow

```
App.js (useEffect on mount)
  └─► getAllPokemon(initialUrl)          → GET /api/v2/pokemon/?limit=20&offset=0
        └─► response.results[]           → array of { name, url }
              └─► cargandoPokemon(results)
                    └─► Promise.all(
                          results.map(pokemon => getPokemon(pokemon.url))
                        )               → N parallel GET requests (one per Pokémon)
                          └─► setInfoPokemon(datosPokemon)
```

### Service Layer — `src/services/pokemon.js`

Both functions use the native `fetch` API wrapped in a manual `Promise`:

```js
// Fetches a paginated list: { count, next, previous, results[] }
export async function getAllPokemon(url) { ... }

// Fetches full detail for a single Pokémon by URL
export async function getPokemon(url) { ... }
```

### Pagination

- `next` / `previous` URLs are stored in state (`nextPageUrl`, `prevPageUrl`).
- Clicking **Next** or **Previous** calls `getAllPokemon` with the stored URL, then re-runs `cargandoPokemon`.
- Pagination buttons are duplicated — rendered both above and below the table.

### Data Used per Pokémon

| Field | Used In |
|---|---|
| `name` | `TablaPokemon`, `ModalPokemon` header |
| `sprites.front_default` | `TablaPokemon` image, `ModalPokemon` card image |
| `types[].type.name` | `ModalPokemon` type badges |
| `height` | `ModalPokemon` |
| `weight` | `ModalPokemon` |
| `abilities[].ability.name` | `ModalPokemon` |
| `base_experience` | `ModalPokemon` |

---

## 3. Identified Code Anti-Patterns

### 🔴 Critical

#### AP-01 — Explicit Promise wrapping of `async/await` (Promise Constructor Anti-Pattern)
**File:** `src/services/pokemon.js` (lines 4–21)

```js
// ❌ Current — redundant Promise wrapper around an already-async fetch
export async function getAllPokemon(url) {
    return new Promise((resolve, reject) => {
        fetch(url)
            .then(res => res.json())
            .then(data => { resolve(data); })
        // reject is never called — errors are silently swallowed
    })
}
```

The `reject` parameter is declared but **never called**, meaning network errors and non-2xx responses are silently ignored. The `async` keyword on the function is also redundant since the body already returns a `Promise`.

---

#### AP-02 — No error handling on any API call
**Files:** `src/services/pokemon.js`, `src/App.js`

No `try/catch`, no `.catch()`, no error state. A failed network request will leave the app in a permanent loading state with no user feedback.

---

#### AP-03 — `console.log` left in production code
**Files:** `src/App.js` (line 68), `src/components/ModalPokemon/ModalPokemon.js` (line 86)

```js
// App.js
console.log(pokemon);

// ModalPokemon.js
console.log(pokemonModal.sprites);
```

Debug statements expose internal data structures in the browser console.

---

### 🟡 Moderate

#### AP-04 — Color logic duplicated across two files
**Files:** `src/helper/tipoColor.js`, `src/components/ModalPokemon/ModalPokemon.js`

`tipoColor.js` exports a color map object, but `ModalPokemon.js` re-implements the same mapping as a 80-line `switch` statement internally — and **never imports** `tipoColor.js`. The helper file is effectively dead code.

Additionally, the key `"pyschic"` is misspelled (should be `"psychic"`) in **both** files, meaning Psychic-type Pokémon always fall through to the default color.

---

#### AP-05 — Array index used as React `key`
**File:** `src/App.js` (line 99), `src/components/ModalPokemon/ModalPokemon.js` (line 118)

```jsx
// ❌ Index as key — breaks reconciliation on reorder/pagination
{infoPokemon.map((pokemon, i) => <TablaPokemon key={i} ... />)}
{pokemonModal.abilities?.map((ability, i) => <CardText>{i+1}.-{ability.ability.name}</CardText>)}
```

Using array index as `key` causes incorrect DOM reconciliation when the list order changes (e.g., on pagination).

---

#### AP-06 — Missing `key` prop on mapped elements
**File:** `src/components/ModalPokemon/ModalPokemon.js` (lines 100–104, 117–119)

```jsx
// ❌ No key on Container inside types.map()
{pokemonModal?.types?.map(type => (
    <Container className="...">  {/* missing key */}
        <Button ...>{type.type.name}</Button>
    </Container>
))}

// ❌ No key on CardText inside abilities.map()
{pokemonModal.abilities?.map((ability, i) => (
    <CardText>{i+1}.-{ability.ability.name}</CardText>  {/* missing key */}
))}
```

---

#### AP-07 — Props accessed via `props` object instead of destructuring at signature
**Files:** `src/components/TablaPokemon/TablaPokemon.js`, `src/components/ModalPokemon/ModalPokemon.js`

Props are destructured inside the function body rather than at the parameter level, adding unnecessary boilerplate. No PropTypes or TypeScript interfaces define the expected shape.

---

#### AP-08 — Hardcoded API base URL in component
**File:** `src/App.js` (line 18)

```js
const initialUrl = 'https://pokeapi.co/api/v2/pokemon/';
```

The base URL is defined as a local constant inside the component rather than in a shared config or environment variable. Any URL change requires modifying component logic.

---

### 🟢 Minor / Style

#### AP-09 — Inconsistent spacing in `useState` declarations
**File:** `src/App.js` (lines 12–17)

```js
const[infoPokemon, setInfoPokemon] = useState([]);  // no space before [
const [show, setShow] = useState(false);             // space before [
```

---

#### AP-10 — Typo in CSS class name
**File:** `src/App.js` (lines 82, 104)

```jsx
className="... alig-items-center ..."
// Should be: align-items-center
```

The Bootstrap utility class is misspelled, so vertical alignment is not applied.

---

#### AP-11 — Broken `steel` type hex color value
**File:** `src/helper/tipoColor.js` (line 10), `src/components/ModalPokemon/ModalPokemon.js` (line 49)

```js
steel: '#9eb7b',  // ❌ Only 5 hex digits — invalid CSS color
```

---

#### AP-12 — Stale / broken test
**File:** `src/App.test.js`

```js
// Test looks for "learn react" text — this is the CRA boilerplate test.
// It will fail immediately since App renders Pokémon data, not that text.
const linkElement = getByText(/learn react/i);
```

The only test in the project is the default CRA placeholder and does not test any actual application behavior.

---

#### AP-13 — `serviceWorker.register()` called unconditionally
**File:** `src/index.js` (line 17)

The service worker is registered in all environments. This can cause stale cache issues during development and is generally not recommended without explicit opt-in logic.

---

## Summary Table

| ID | Severity | File(s) | Issue |
|---|---|---|---|
| AP-01 | 🔴 Critical | `services/pokemon.js` | Promise constructor anti-pattern + silent error swallowing |
| AP-02 | 🔴 Critical | `services/pokemon.js`, `App.js` | Zero error handling on all API calls |
| AP-03 | 🔴 Critical | `App.js`, `ModalPokemon.js` | `console.log` in production paths |
| AP-04 | 🟡 Moderate | `helper/tipoColor.js`, `ModalPokemon.js` | Duplicated color logic; dead helper file; misspelled type key |
| AP-05 | 🟡 Moderate | `App.js`, `ModalPokemon.js` | Array index used as React `key` |
| AP-06 | 🟡 Moderate | `ModalPokemon.js` | Missing `key` prop on mapped JSX elements |
| AP-07 | 🟡 Moderate | `TablaPokemon.js`, `ModalPokemon.js` | No prop types / interfaces defined |
| AP-08 | 🟡 Moderate | `App.js` | Hardcoded API URL inside component |
| AP-09 | 🟢 Minor | `App.js` | Inconsistent `useState` spacing |
| AP-10 | 🟢 Minor | `App.js` | Typo in Bootstrap class `alig-items-center` |
| AP-11 | 🟢 Minor | `tipoColor.js`, `ModalPokemon.js` | Invalid 5-digit hex for `steel` type |
| AP-12 | 🟢 Minor | `App.test.js` | Stale CRA boilerplate test — tests nothing real |
| AP-13 | 🟢 Minor | `index.js` | Unconditional service worker registration |
