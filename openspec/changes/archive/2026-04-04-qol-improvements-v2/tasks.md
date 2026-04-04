## 1. Storage & Data Layer

- [x] 1.1 Update `storage.ts`: change schema from `{ wrongCount }` to `{ score }`, add migration logic for old records, add `incrementScore(cityId, distanceKm)` function, add `resetAllScores()` function
- [x] 1.2 Update `cities.ts`: after loading, sort by population and assign `nationalRank` to each city. Export updated `City` type with `nationalRank: number`
- [x] 1.3 Add ordinal formatting helper (`formatOrdinal`: 1→"1st", 2→"2nd", 3→"3rd", etc.)

## 2. Game State & Selection Logic

- [x] 2.1 Update `useGameState`: add `recentIds` ring buffer (last 10) to reducer state, populate on each `START_ROUND`
- [x] 2.2 Update `pickWeightedRandom`: accept `excludeIds: string[]`, filter them from pool, use `1 + score` for weighting
- [x] 2.3 Update `confirm` action: call `incrementScore(cityId, distanceKm)` instead of `incrementWrongCount`. Call with distance-based penalty on miss, fixed +10 on give-up
- [x] 2.4 Add session stats to reducer: `correctCount`, `wrongCount`, `streak` — update on CONFIRM and GIVE_UP actions
- [x] 2.5 Remove `showLabels` state and auto-confirm: map click triggers place + confirm in one action (remove PLACE_PIN as separate step)

## 3. Map Component

- [x] 3.1 Remove `showLabels` prop and the `Layer` element that hides place labels
- [x] 3.2 Update `fitToPins`: enforce minimum bounding box of ~0.9° lat × 1.3° lng, expand symmetrically around midpoint when pins are close
- [x] 3.3 Add haptic feedback: call `navigator.vibrate(50)` on correct, `navigator.vibrate([30,30,30])` on miss/give-up (guard with `if (navigator.vibrate)`)

## 4. UI Layout & Components

- [x] 4.1 Update header: remove labels toggle, add session stats display (correct/wrong counters + streak flame), keep timer
- [x] 4.2 Update prompt bar: remove Confirm button (auto-confirm), keep city name + Give up only
- [x] 4.3 Mobile layout: move prompt bar to bottom of viewport on screens < 640px using Tailwind responsive classes
- [x] 4.4 Update `ResultOverlay`: add national rank display ("Xth most populated in France") using city's `nationalRank`
- [x] 4.5 Update keyboard shortcuts: remove Space/Enter → confirm during guessing, keep Space/Enter → next and Escape → give-up

## 5. Launcher & Navigation

- [x] 5.1 Add URL persistence in `App.tsx`: read `?game=` on load, write via `pushState` on game enter/exit, listen to `popstate` for back button
- [x] 5.2 Add review mode to `GameLauncher`: toggle/button that passes `reviewMode: true` to the game, filter cities to those with `score > 0`, show "no missed cities" message if pool is empty
- [x] 5.3 Add reset progress button to `GameLauncher`: calls `resetAllScores()` with a confirmation prompt before wiping
