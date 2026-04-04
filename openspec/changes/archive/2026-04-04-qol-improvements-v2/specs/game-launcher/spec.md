## MODIFIED Requirements

### Requirement: Game mode selection screen

The application SHALL display a game launcher screen on startup, unless a game is specified in the URL. The launcher MUST show available game modes, a review mode option, and a reset progress button.

#### Scenario: App startup shows launcher

- **WHEN** the user opens the application with no `game` query parameter
- **THEN** the launcher screen MUST be displayed
- **AND** it SHALL list at least one game mode ("City Placement")
- **AND** no game SHALL be started automatically

#### Scenario: App startup with URL param

- **WHEN** the user opens the application with `?game=city-placement` in the URL
- **THEN** the launcher MUST be bypassed and the city-placement game MUST start directly

#### Scenario: Selecting a game mode

- **WHEN** the user clicks on a game mode card
- **THEN** the selected game MUST start
- **AND** the launcher screen MUST be replaced by the game view
- **AND** the URL MUST be updated with `?game=<game-id>`

#### Scenario: Returning to launcher

- **WHEN** the user is in a game and clicks a back/home button
- **THEN** the launcher screen MUST be displayed again
- **AND** the `game` query parameter MUST be removed from the URL

## ADDED Requirements

### Requirement: Review mode toggle

The launcher SHALL offer a way to start the game in review mode, which limits the city pool to previously-missed cities.

#### Scenario: Review mode available

- **WHEN** the launcher is displayed
- **THEN** a review mode option MUST be visible alongside the normal game start

#### Scenario: Starting review mode

- **WHEN** the user selects review mode
- **THEN** the game MUST start with only cities that have `score > 0` in localStorage

#### Scenario: Review mode with no missed cities

- **WHEN** the user selects review mode but no cities have been missed
- **THEN** a message MUST be shown: "No missed cities yet. Play some rounds first!"
- **AND** the game MUST NOT start

### Requirement: Reset progress button

The launcher SHALL provide a button to wipe all stored learning data.

#### Scenario: Reset button visible

- **WHEN** the launcher is displayed
- **THEN** a reset progress button MUST be visible

#### Scenario: Reset with confirmation

- **WHEN** the user clicks the reset button
- **THEN** a confirmation dialog MUST appear before data is wiped
- **AND** on confirmation, all score data MUST be removed from localStorage
