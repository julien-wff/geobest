# city-placement-game Specification

## Purpose
TBD - created by archiving change geo-trainer-scaffolding. Update Purpose after archive.
## Requirements
### Requirement: Game Initialization

The city-placement game SHALL start with a map zoomed to show all of France, with no city labels visible by default.

#### Scenario: Game start

- **WHEN** the user opens the city-placement game mode
- **THEN** the map MUST be displayed zoomed out to show the full extent of France
- **AND** a city name SHALL be shown as the prompt (e.g. "Where is Lyon?")
- **AND** no pin has been placed yet
- **AND** city labels on the map MUST be hidden

---

### Requirement: Pin Placement

The user SHALL interact with the map to place a guess pin before confirming.

#### Scenario: Placing a pin

- **WHEN** the user clicks anywhere on the map
- **THEN** a pin MUST be placed at the clicked coordinates
- **AND** the pin SHALL be repositionable by clicking elsewhere before confirming
- **AND** a "Confirm" button MUST become enabled

#### Scenario: Confirming a guess

- **WHEN** the user clicks "Confirm"
- **THEN** the true location pin MUST be revealed on the map
- **AND** a line SHALL be drawn between the guess pin and the true location
- **AND** the distance in kilometers MUST be displayed
- **AND** the elapsed time since the city was shown MUST be displayed
- **AND** the city's population SHALL be displayed, formatted as `1.2M` for millions or `348k` for thousands

---

### Requirement: City Labels Toggle

The user SHALL be able to reveal city name labels on the map as a hint.

#### Scenario: Toggling labels on

- **WHEN** the user activates the city labels toggle
- **THEN** city name labels MUST become visible on the map

#### Scenario: Toggling labels off

- **WHEN** the user deactivates the city labels toggle
- **THEN** city name labels MUST be hidden from the map

---

### Requirement: Progression

After seeing the result, the user SHALL be able to advance to the next city indefinitely.

#### Scenario: Advancing to the next city

- **WHEN** the result is displayed and the user clicks "Next"
- **THEN** a new city MUST be drawn (weighted toward previously wrong answers)
- **AND** the map SHALL reset (pins and line removed, zoom and position unchanged)
- **AND** the timer MUST reset

---

### Requirement: Weighted City Selection

Cities the user has placed incorrectly MUST be drawn more frequently.

#### Scenario: City draw weighting

- **WHEN** the game draws the next city
- **THEN** cities with a higher wrong-answer count SHALL have a proportionally higher chance of being selected
- **AND** cities with no wrong answers MUST still have a baseline chance of appearing

