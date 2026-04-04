## Context

GeoTrainer is a single-page Vite + React + TypeScript app. The city-placement game uses Mapbox GL for the map, localStorage for score persistence, and a simple `useReducer`-based game state. The launcher and game are toggled via React state in `App.tsx`. There is no router.

The game loop is currently: see city → click map → click Confirm → see result → click Next. Twelve QoL improvements are proposed to tighten this loop, improve mobile ergonomics, and make the spaced-repetition scoring smarter.

## Goals / Non-Goals

**Goals:**
- Faster play loop (auto-confirm removes one tap per round)
- Better mobile ergonomics (bottom ribbon, haptics)
- Smarter learning curve (distance-weighted scores, last-10 exclusion)
- Richer feedback (national rank, session stats, streak)
- Better session continuity (URL persistence, review mode, reset)

**Non-Goals:**
- No new game modes
- No backend/server-side anything
- No routing library — plain `URLSearchParams` + `pushState`
- No animations beyond existing Mapbox transitions
- No internationalization

## Decisions

### 1. Auto-confirm replaces two-step pin placement
**Decision**: Map click immediately places pin + confirms. No repositioning.
**Rationale**: The user almost never adjusts after initial click. One tap = one round step. This cuts the guessing phase interaction from 2 actions to 1.
**Alternative considered**: Long-press to confirm — adds complexity, unfamiliar UX pattern for this context.

### 2. Storage schema: float score replaces integer wrongCount
**Decision**: Change `{ wrongCount: number }` to `{ score: number }` where score is a float accumulating `distanceKm / 20` per miss.
**Rationale**: A 500km miss should weigh 25x more than a 20km miss. Linear scaling is simple and proportional.
**Migration**: On first read, if a record has `wrongCount` (old schema), convert it: `score = wrongCount * 5` (assumes average ~100km miss). If neither field exists, default to 0.
**Give-up penalty**: Fixed `+10` (equivalent to a ~200km miss). No pin = no distance to compute.

### 3. City exclusion via in-memory ring buffer
**Decision**: Track last 10 city IDs in an array in the game state reducer. Pass to `pickWeightedRandom` as exclusion set.
**Rationale**: In-memory is fine — the buffer resets on reload, which is desirable (fresh session = fresh variety). No need to persist this.
**Edge case**: If city pool minus exclusions is empty (< 10 cities loaded), reduce exclusion window. Filter first, then weight.

### 4. National rank pre-computed at load time
**Decision**: After `loadCities()`, sort by population descending and attach `nationalRank: number` to each city object.
**Rationale**: One-time O(n log n) sort at load. Zero cost at result display time. No need for regional rank — national is simpler and more meaningful.

### 5. URL persistence via pushState
**Decision**: Use `history.pushState` / `history.replaceState` with `?game=<id>` param. On load, read `URLSearchParams` and auto-select game. On back button, listen to `popstate` event.
**Rationale**: No router dependency for a single param. `pushState` integrates with browser back button naturally.

### 6. Mobile layout: bottom-fixed prompt bar
**Decision**: On screens < 640px, the guessing prompt bar renders as a fixed bar at the viewport bottom. On desktop, it stays below the header.
**Rationale**: Thumb zone on mobile is the bottom third of the screen. The result overlay already appears at the bottom — the prompt bar in the same position creates a consistent interaction zone.
**Implementation**: CSS-only via Tailwind responsive classes. Same component, different positioning.

### 7. Minimum zoom via bounding box expansion
**Decision**: In `fitToPins`, compute the natural bounding box of both pins. If either dimension is less than the minimum (0.9° lat or 1.3° lng), expand symmetrically around the midpoint.
**Rationale**: This is more precise than capping `maxZoom` because it guarantees a consistent geographic area (~100km) regardless of viewport size. The current `maxZoom: 10` is replaced by this logic.

### 8. Session stats in reducer
**Decision**: Add `correctCount`, `wrongCount`, and `streak` to the game state reducer. These are pure in-memory counters, no persistence.
**Rationale**: Reducer is the natural home — stats update atomically with game phase transitions.

### 9. Review mode as a city filter
**Decision**: Review mode is a boolean flag passed to the game component. When active, `loadCities()` result is filtered to only cities with `score > 0` in localStorage.
**Rationale**: Simple filter, no new game mode or separate component. Same game, different pool.

## Risks / Trade-offs

- **Auto-confirm removes pin adjustment** → Accepted trade-off. User confirmed they rarely adjust. No undo path — the click is final.
- **Storage migration** → Old `wrongCount` data silently converts to approximate `score`. Precision loss is acceptable for a learning game. Worst case: user resets progress.
- **Haptic API availability** → `navigator.vibrate` is not available on iOS Safari. Guard with `if (navigator.vibrate)`. Silent no-op on unsupported browsers.
- **Review mode with empty pool** → If no cities have been missed yet, review mode has nothing to show. Display a message: "No missed cities yet. Play some rounds first!"
