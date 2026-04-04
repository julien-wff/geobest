## Why

The game is functional but the UX has friction points that slow down the play loop and reduce learning effectiveness. The confirm button adds an unnecessary tap, city labels toggle is dead code, the header wastes space, mobile ergonomics are poor (action buttons at top, far from thumb), and the scoring system doesn't differentiate between a near-miss and a wildly wrong guess. These are all small, independent improvements that compound into a much better experience.

## What Changes

- **Remove labels toggle**: Delete the city labels show/hide toggle and all associated code. Labels are already hidden by the Mapbox style — this is dead code.
- **Auto-confirm on map click**: Clicking the map immediately places the pin and reveals the result. No separate Confirm button. Faster play loop.
- **Mobile ribbon at bottom**: Move the prompt bar (city name + Give up) to the bottom of the screen on mobile for thumb-friendly access.
- **URL param persistence**: Persist the active game in the URL (`?game=city-placement`) so refreshing stays on the game instead of returning to the launcher.
- **National rank in result card**: Show the city's population rank ("3rd most populated in France") in the result overlay.
- **Distance-weighted scoring**: Replace flat `wrongCount += 1` with `score += distanceKm / 20`. Cities you miss by a lot appear much more often than cities you barely miss.
- **Exclude last 10 cities**: Don't repeat any of the last 10 cities shown. Prevents annoying back-to-back repeats.
- **Session stats + streak in header**: Show correct/wrong counters and a streak indicator in the header. Resets on page reload.
- **Minimum zoom on result**: Prevent the map from zooming in too tight when the guess is very close. Enforce a ~100km minimum view.
- **Haptic feedback**: Vibrate on correct/miss for tactile feedback on mobile.
- **Review mode**: A launcher option to practice only cities you've previously missed.
- **Reset progress**: A launcher button to wipe all stored scores.

## Capabilities

### New Capabilities
- `url-persistence`: Persist active game selection in URL query params. Read on load, update on navigate.
- `city-ranking`: Pre-compute national population rank for each city at load time. Expose rank in result display.
- `session-stats`: Track in-memory session counters (correct, wrong, current streak) and display in header.
- `review-mode`: Filter city pool to only previously-missed cities. Launcher toggle to activate.

### Modified Capabilities
- `city-placement-game`: Auto-confirm on map click (removes confirm step), mobile-bottom prompt bar layout, minimum zoom enforcement on result view, haptic feedback on confirm.
- `score-storage`: Change schema from `{ wrongCount: number }` to `{ score: number }` (float). Distance-weighted penalty formula. Give-up penalty = +10.
- `game-launcher`: Add review mode toggle and reset progress button. Read/write URL params for game selection.
- `keyboard-shortcuts`: Remove Space/Enter → confirm shortcut (no longer needed). Keep Space/Enter → next and Escape → give-up.

## Impact

- **Storage**: `localStorage` schema changes — existing `wrongCount` data needs migration or reset.
- **Components**: `CityPlacementGame` (header, prompt bar, confirm flow), `Map` (remove `showLabels` prop, adjust `fitToPins`), `ResultOverlay` (add rank), `GameLauncher` (review mode, reset, URL params).
- **Libs**: `storage.ts` (new schema + API), `cities.ts` (add rank computation).
- **No new dependencies**.
