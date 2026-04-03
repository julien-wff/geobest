## Context

GeoTrainer is a React/TypeScript city guessing game using Mapbox GL. Currently the game auto-starts on page load, has no keyboard navigation, no way to skip a city, and the layout is desktop-only with a tall header. The map uses Mapbox's default projection which can show a globe at low zoom levels.

## Goals / Non-Goals

**Goals:**
- Keyboard-driven game flow (Space/Enter to confirm guess and advance)
- Game launcher screen with mode selection (extensible for future modes)
- Purely 2D mercator map (no globe projection)
- Compact header for more map real estate
- Fully responsive layout for mobile devices
- Give-up mechanic with score tracking
- Map zoom reset to France bounds after each round

**Non-Goals:**
- Adding new game modes (just the launcher infrastructure)
- Changing the scoring algorithm or distance threshold
- Touch gestures beyond basic tap-to-place
- Offline support or PWA features

## Decisions

### 1. Game launcher as a new route component
Create a `GameLauncher` component rendered by `App.tsx` as the default view. It shows available game modes as cards. Clicking a card navigates to that game. This keeps game components lazy-loadable and makes adding modes trivial.

**Alternative**: Query parameter or state toggle — rejected because a dedicated component is cleaner and allows future routing.

### 2. Keyboard shortcuts via useEffect in game component
Register `keydown` listeners in the city-placement game component. Space/Enter trigger the same action as the current primary button (Confirm during guessing, Next City during results).

**Alternative**: Global hotkey library — overkill for two keys.

### 3. Give-up as a game state action
Add a `giveUp` action to `useGameState` that transitions from "guessing" to "result" with distance set to `Infinity` and a `gaveUp: boolean` flag. Storage increments `wrongCount` same as a miss. The result overlay shows "Gave up" verdict.

**Alternative**: Separate "skipped" counter — rejected to keep storage simple; giving up is functionally a wrong answer.

### 4. Map projection set to mercator
Set `projection: "mercator"` on the Mapbox `<Map>` component to force 2D at all zoom levels.

### 5. Zoom reset via fitBounds
After confirming a guess and advancing to next city, call `map.fitBounds` with the France bounding box. Expose this via a callback from the Map component or a ref.

### 6. Responsive layout with Tailwind breakpoints
Use Tailwind's responsive utilities (`sm:`, `md:`) to stack the header elements vertically on mobile, reduce padding, and ensure the map fills available viewport height. The result overlay becomes a bottom sheet on mobile.

## Risks / Trade-offs

- **Keyboard shortcuts may conflict with map controls** → Only bind when map is not focused on text input; Space/Enter don't conflict with Mapbox default bindings.
- **Give-up counting as wrong may frustrate users** → Acceptable; it keeps the weighted selection honest. The UI clearly labels it as "Gave up" not "Wrong".
- **Zoom reset animation may feel jarring** → Use Mapbox `fitBounds` with padding and animation duration for smooth transition.
