# city-data Specification

## Purpose
TBD - created by archiving change geo-trainer-scaffolding. Update Purpose after archive.
## Requirements
### Requirement: City Dataset

A preprocessing script (`scripts/prepare-cities.ts`) SHALL convert the raw `public/fr.json` into a clean `public/cities.json` that the app fetches directly.

#### Scenario: Script output shape

- **WHEN** the script runs
- **THEN** it MUST write `public/cities.json` containing an array of objects with: `id` (string — slugified city name), `name` (string), `lat` (number), `lng` (number), `region` (string), `population` (number)
- **AND** `lat`, `lng`, and `population` MUST be numeric (not strings)

#### Scenario: Top 100 filtering

- **WHEN** the script processes the raw JSON (≥600 entries)
- **THEN** entries MUST be sorted descending by `population`
- **AND** only the top 100 SHALL be written to `cities.json`

#### Scenario: App loading

- **WHEN** the app starts
- **THEN** it SHALL fetch `/cities.json` and use it as-is — no further parsing needed

---

### Requirement: Extensibility

The `City` type MUST be generic enough to represent cities from any country so future world regions can be added.

#### Scenario: Typed for extensibility

- **WHEN** reviewing the TypeScript type definition
- **THEN** the `City` type SHALL NOT contain France-specific fields
- **AND** the loader function MUST be the single place where raw JSON is mapped to `City`

