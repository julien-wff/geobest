## Context

Greenfield Vite + React 19 + Tailwind v4 + TypeScript project. No routing, no backend — all state is local.

## Goals / Non-Goals

**Goals:**
- Working city-placement game mode end-to-end
- Mapbox map with pin placement, result reveal, and label toggle
- Weighted city selection backed by localStorage
- Clean `games/` folder convention for future modes

**Non-Goals:**
- User accounts or server-side persistence
- Multiple game modes (structure for them, but only one implemented)
- Mobile-first layout (desktop-first, responsive later)

## Decisions

### Decision 1: Map library — react-map-gl v8 + mapbox-gl

`react-map-gl` wraps `mapbox-gl` with idiomatic React components (`<Map>`, `<Marker>`, `<Source>`, `<Layer>`). Good TypeScript types, actively maintained, works with Mapbox tokens.

Mapbox token will be read from `VITE_MAPBOX_TOKEN` env var.

### Decision 2: City data — preprocessed static JSON

`public/fr.json` is the raw source (~600 cities, all numeric fields as strings). A one-off Node script (`scripts/prepare-cities.ts`) reads it, converts lat/lng to numbers, drops unnecessary fields, sorts by population desc, takes the top 100, and writes the result to `public/cities.json`.

Fields kept: `id` (slugified name), `name`, `lat`, `lng`, `region` (from `admin_name`), `population` (number). Population is used for sorting and displayed in the result overlay formatted as `1.2M` / `348k`.

The app fetches `/cities.json` at startup — no runtime parsing needed. `fr.json` stays as the raw source for re-running the script.

### Decision 3: Game mode convention — `src/games/<mode-name>/`

Each game mode lives in its own folder with an `index.tsx` entry point. `App.tsx` renders the active mode. Adding a new mode = new subfolder + one line in App. No router needed for now (single active mode).

### Decision 4: Weighted random selection

Weight for city `i` = `1 + wrongCount[i]`. Draw by computing cumulative weights and picking a random point in `[0, totalWeight)`. Simple and effective; no external library needed.

### Decision 5: Distance calculation — Haversine formula

Implemented inline in a small `src/lib/geo.ts` util. No dependency needed for a single function.

### Decision 6: State management — React state only

Game state (current city, placed pin, phase: `guessing | result`, timer) lives in a `useGameState` hook inside the game mode folder. No global state needed for v1.

## File Structure

```
src/
├── lib/
│   ├── cities.ts              # fetch /fr.json, parse, top-100 filter → City[]
│   ├── storage.ts             # localStorage read/write for scores
│   └── geo.ts                 # haversine distance util
├── games/
│   └── city-placement/
│       ├── index.tsx          # Top-level component for this mode
│       ├── useGameState.ts    # Game loop logic + timer
│       └── ResultOverlay.tsx  # Distance + time result panel
├── components/
│   └── Map.tsx                # react-map-gl wrapper
└── App.tsx                    # Renders <CityPlacementGame />
```
