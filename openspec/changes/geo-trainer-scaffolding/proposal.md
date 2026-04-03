## Why

Practicing city placement for GeoGuessr requires active recall, but no focused
tool exists for French geography training. This app provides a fast, distraction-
free way to drill city locations on a real map, with a feedback loop that surfaces
weak spots over time.

## What Changes

- Bootstrap a Vite + React + Tailwind app with a Mapbox-powered interactive map
- Add a static dataset of the top 100 French cities (name, lat/lng, population) — a few examples provided, full data to be supplied
- Implement the city-placement game mode: guess a city's location, get distance + time feedback
- Store per-city wrong-answer counts in localStorage to weight future draws
- Establish a `games/` folder convention so new game modes slot in cleanly

## Capabilities

### New Capabilities
- `city-placement-game`: Core game loop — draw a weighted random city, place a pin, reveal result
- `city-data`: Static dataset of top 100 French cities with coordinates
- `score-storage`: localStorage persistence for wrong-answer weights and session stats

### Modified Capabilities
<!-- none — greenfield project -->

## Impact

- `src/data/cities-france.ts`: new static city dataset (stub with a few examples)
- `src/lib/storage.ts`: localStorage read/write helpers
- `src/games/city-placement/`: game mode components + logic
- `src/components/Map.tsx`: reusable Mapbox wrapper
- `src/App.tsx`: replaced with game mode entry point
- `package.json`: adds `react-map-gl`, `mapbox-gl`
