## Why

The city placement game is functional but lacks polish for daily use. There's no way to navigate the game with keyboard alone, no game mode selection screen, the banner wastes vertical space, the map zoom doesn't reset between rounds, there's no way to give up on a city, and the layout breaks on mobile devices. These friction points reduce engagement and make the app feel like a prototype.

## What Changes

- Add keyboard shortcuts: Space/Enter to advance to next step (confirm guess, next city)
- Replace auto-start with a game mode selector screen (currently one mode, but extensible)
- Force the map to pure 2D view (no globe/3D projection at low zoom levels)
- Reduce the banner/header height for better screen real estate
- Make the entire UI responsive for mobile play
- Add a "Give up" button that skips the current city and records it as a failure in the score
- Reset map zoom to default France bounds after each city selection/confirmation

## Capabilities

### New Capabilities
- `game-launcher`: Game mode selection screen shown on app start, replacing auto-start behavior
- `keyboard-shortcuts`: Keyboard navigation for game flow (Space/Enter to confirm/advance)
- `give-up`: Give up action that skips a city and records a failure in scoring

### Modified Capabilities
- `city-placement-game`: Banner height reduction, responsive layout, map zoom reset on confirm, 2D-only map projection

## Impact

- `src/App.tsx` — route to launcher screen instead of directly to game
- `src/games/city-placement/index.tsx` — responsive layout, smaller banner, keyboard listeners, give up button
- `src/games/city-placement/useGameState.ts` — give up logic, zoom reset callback
- `src/components/Map.tsx` — disable globe projection, expose zoom reset
- `src/lib/storage.ts` — may need to track give-ups alongside wrong counts
