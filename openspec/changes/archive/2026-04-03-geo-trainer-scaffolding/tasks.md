## 1. Dependencies

- [x] 1.1 Install `react-map-gl` and `mapbox-gl` and their types

## 2. Data preparation

- [x] 2.0 Create `scripts/prepare-cities.ts` — reads `public/fr.json`, converts lat/lng to numbers, keeps `id` (slugified name), `name`, `lat`, `lng`, `region`, sorts by population desc, writes top 100 to `public/cities.json`
- [x] 2.0b Run the script to generate `public/cities.json`

## 3. Data & Utilities

- [x] 2.1 Create `src/lib/cities.ts` — fetch `/cities.json` and return `City[]`; define the `City` type here (`id`, `name`, `lat`, `lng`, `region`, `population`)
- [x] 2.2 Create `src/lib/geo.ts` with haversine distance function
- [x] 2.3 Create `src/lib/storage.ts` with read/write helpers for `geo-trainer:scores`

## 3. Map Component

- [x] 3.1 Create `src/components/Map.tsx` wrapping react-map-gl with click-to-place-pin, show/hide labels toggle, and result markers + line

## 4. Game Logic

- [x] 4.1 Create `src/games/city-placement/useGameState.ts` — city draw (weighted), timer, phase (`guessing | result`), confirm/next actions
- [x] 4.2 Create `src/games/city-placement/ResultOverlay.tsx` — displays distance and elapsed time after confirm

## 5. Game UI

- [x] 5.1 Create `src/games/city-placement/index.tsx` — assembles Map + prompt header + confirm button + ResultOverlay + labels toggle

## 6. App Entry

- [x] 6.1 Update `src/App.tsx` to render `<CityPlacementGame />`
- [x] 6.2 Create `.env.example` with `VITE_MAPBOX_TOKEN=` placeholder

## 7. Verify

- [x] 7.1 Build passes — app compiles clean
- [x] 7.2 Wrong answers increment localStorage counts and affect next draw weighting
