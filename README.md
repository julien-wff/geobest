# GeoTrainer

A geography training tool for practicing French city placement — designed to make you dangerous at GeoGuessr.

You get a city name. You click on the map where you think it is. You find out how wrong you were. Repeat until you stop being wrong.

![Game preview](./.github/assets/preview.png)

The game tracks your mistakes and surfaces cities you keep missing more often, so weak spots get drilled instead of ignored.

## What it does

- **City placement game** — guess where French cities are on a blank map
- **Weighted repetition** — cities you miss appear more frequently in future rounds
- **Give up** — bail on a city you don't know; it counts as a miss
- **Labels toggle** — show/hide city names on the map as a hint system
- **Keyboard shortcuts** — Space/Enter to confirm or advance, Escape to give up
- **Score tracking** — wrong-answer counts persist in localStorage across sessions
- **Responsive** — works on mobile (bottom sheet results) and desktop (card overlay)

The dataset covers the top 100 French cities, each with coordinates, region, and population.

## Tech

- **React 19** + TypeScript
- **Vite** (bundler + dev server)
- **Mapbox GL** via `react-map-gl` for the interactive map
- **Tailwind CSS 4** for styling
- **React Compiler** for automatic memoization
- **Bun** as the package manager

State management is a `useReducer` hook with clean phase transitions: `guessing` → `result` → next round. Distance is calculated with the Haversine formula. City selection uses a weighted random draw proportional to accumulated wrong counts.

## How it was built

This project is an exploration of a development process using **Claude Code** + **OpenSpec**.

The idea: before writing any code, write structured specs. OpenSpec is a lightweight workflow that produces three artifacts per feature — a design document, a spec, and a task list. Claude Code then implements from those artifacts, with the specs acting as a persistent source of truth that survives context resets.

Each feature went through:
1. **Proposal** — what problem, what solution, what's out of scope
2. **Design** — decisions, trade-offs, technical approach
3. **Spec** — concrete requirements as testable scenarios
4. **Tasks** — ordered implementation steps

The `openspec/` directory holds all of this. Active specs live in `openspec/specs/`. Completed changes are archived in `openspec/changes/archive/` with the full history of design decisions.

This is not a production app. It's a testbed for the process — exploring what it feels like to build with AI when the specs are tight, the tasks are explicit, and the context is managed deliberately.

## Getting started

You'll need a [Mapbox access token](https://account.mapbox.com/).

```bash
# Install dependencies
bun install

# Set your Mapbox token
echo "VITE_MAPBOX_TOKEN=your_token_here" > .env

# Start dev server
bun run dev
```

Other commands:

```bash
bun run build    # TypeScript check + production build
bun run lint     # ESLint
bun run preview  # Preview the production build
```

## Project structure

```
src/
├── App.tsx                    # Top-level router (launcher vs. active game)
├── components/
│   ├── GameLauncher.tsx       # Game selection screen
│   └── Map.tsx                # Reusable Mapbox wrapper
├── games/city-placement/
│   ├── index.tsx              # Main game component
│   ├── ResultOverlay.tsx      # Result display (mobile sheet / desktop card)
│   └── useGameState.ts        # Game state logic
└── lib/
    ├── cities.ts              # City type + data loader
    ├── geo.ts                 # Haversine distance
    └── storage.ts             # localStorage score helpers

public/
└── cities.json                # Top 100 French cities dataset

openspec/
├── specs/                     # Active feature specs
└── changes/archive/           # Completed changes with full design history
```
