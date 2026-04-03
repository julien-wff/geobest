## ADDED Requirements

### Requirement: Game Initialization

The city-placement game starts with a map zoomed to show all of France, with no city labels visible by default.

#### Scenario: Game start

- **WHEN** the user opens the city-placement game mode
- **THEN** the map is displayed zoomed out to show the full extent of France
- **AND** a city name is shown as the prompt (e.g. "Where is Lyon?")
- **AND** no pin has been placed yet
- **AND** city labels on the map are hidden

---

### Requirement: Pin Placement

The user interacts with the map to place a guess pin.

#### Scenario: Placing a pin

- **WHEN** the user clicks anywhere on the map
- **THEN** a pin is placed at the clicked coordinates
- **AND** the pin can be repositioned by clicking elsewhere before confirming
- **AND** a "Confirm" button becomes enabled

#### Scenario: Confirming a guess

- **WHEN** the user clicks "Confirm"
- **THEN** the true location pin is revealed on the map
- **AND** a line is drawn between the guess pin and the true location
- **AND** the distance in kilometers is displayed
- **AND** the elapsed time since the city was shown is displayed
- **AND** the city's population is displayed, formatted as `1.2M` for millions or `348k` for thousands

---

### Requirement: City Labels Toggle

The user can reveal city name labels on the map as a hint.

#### Scenario: Toggling labels on

- **WHEN** the user activates the city labels toggle
- **THEN** city name labels become visible on the map

#### Scenario: Toggling labels off

- **WHEN** the user deactivates the city labels toggle
- **THEN** city name labels are hidden from the map

---

### Requirement: Progression

After seeing the result, the user advances to the next city.

#### Scenario: Advancing to the next city

- **WHEN** the result is displayed and the user clicks "Next"
- **THEN** a new city is drawn (weighted toward previously wrong answers)
- **AND** the map resets (pins and line removed, zoom and position unchanged)
- **AND** the timer resets

---

### Requirement: Weighted City Selection

Cities the user has placed incorrectly are drawn more frequently.

#### Scenario: City draw weighting

- **WHEN** the game draws the next city
- **THEN** cities with a higher wrong-answer count have a proportionally higher chance of being selected
- **AND** cities with no wrong answers still have a baseline chance of appearing
