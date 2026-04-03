## 1. Map improvements

- [x] 1.1 Set Mapbox projection to `mercator` in Map component to disable globe/3D
- [x] 1.2 Add a `resetZoom` mechanism (fitBounds to France bbox) exposed from Map component
- [x] 1.3 Call zoom reset when advancing to next city in useGameState/game component

## 2. Game launcher

- [x] 2.1 Create `GameLauncher` component with game mode cards (just "City Placement" for now)
- [x] 2.2 Update `App.tsx` to show launcher by default instead of auto-starting the game
- [x] 2.3 Add a back/home button in the game header to return to launcher

## 3. Give-up mechanic

- [x] 3.1 Add `giveUp` action to `useGameState` that transitions to result with `gaveUp: true` flag and increments wrongCount
- [x] 3.2 Add "Give up" button to the game UI (visible only during guessing phase)
- [x] 3.3 Show "Gave up" verdict in ResultOverlay, hide distance/guess pin when gave up

## 4. Keyboard shortcuts

- [x] 4.1 Add keydown listener for Space/Enter to trigger confirm (guessing) or next city (result)
- [x] 4.2 Add keydown listener for Escape to trigger give-up during guessing phase

## 5. UI polish

- [x] 5.1 Reduce header/banner height to compact single-line layout (max 56px desktop, 48px mobile)
- [x] 5.2 Make game layout responsive: full-width on mobile, bottom-sheet result overlay, touch-friendly buttons (min 44px)
- [x] 5.3 Ensure result overlay adapts to mobile (bottom sheet style) and desktop (centered overlay)
