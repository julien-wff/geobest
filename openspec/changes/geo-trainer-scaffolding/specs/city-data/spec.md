## ADDED Requirements

### Requirement: City Dataset

A preprocessing script (`scripts/prepare-cities.ts`) converts the raw `public/fr.json` into a clean `public/cities.json` that the app fetches directly.

#### Scenario: Script output shape

- **WHEN** the script runs
- **THEN** it writes `public/cities.json` containing an array of objects with: `id` (string — slugified city name), `name` (string), `lat` (number), `lng` (number), `region` (string), `population` (number)
- **AND** `lat`, `lng`, and `population` are numeric (not strings)

#### Scenario: Top 100 filtering

- **WHEN** the script processes the raw JSON (≥600 entries)
- **THEN** entries are sorted descending by `population`
- **AND** only the top 100 are written to `cities.json`

#### Scenario: App loading

- **WHEN** the app starts
- **THEN** it fetches `/cities.json` and uses it as-is — no further parsing needed

---

### Requirement: Extensibility

The data format must not be France-specific at the type level so future world regions can be added.

#### Scenario: Typed for extensibility

- **WHEN** reviewing the TypeScript type definition
- **THEN** the `City` type is generic enough to represent cities from any country
- **AND** the loader function is the single place where raw JSON is mapped to `City`
