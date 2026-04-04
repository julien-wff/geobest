## ADDED Requirements

### Requirement: Persist active game in URL
The application SHALL reflect the currently active game in the URL query parameter `game`. On page load, the app MUST read this parameter and navigate directly to the corresponding game, bypassing the launcher.

#### Scenario: Entering a game updates URL
- **WHEN** the user selects a game from the launcher
- **THEN** the URL MUST be updated to include `?game=<game-id>` (e.g. `?game=city-placement`)
- **AND** the update MUST use `history.pushState` (no full page reload)

#### Scenario: Page load with game param
- **WHEN** the page loads with `?game=city-placement` in the URL
- **THEN** the app MUST skip the launcher and start the city-placement game directly

#### Scenario: Page load without game param
- **WHEN** the page loads with no `game` query parameter
- **THEN** the launcher MUST be displayed as normal

#### Scenario: Returning to launcher clears URL
- **WHEN** the user navigates back to the launcher from a game
- **THEN** the `game` query parameter MUST be removed from the URL
- **AND** the update MUST use `history.pushState`

#### Scenario: Browser back button
- **WHEN** the user presses the browser back button while in a game
- **THEN** the app MUST return to the launcher
- **AND** the URL MUST reflect the launcher state (no `game` param)
