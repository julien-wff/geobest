# game-launcher Specification

## Purpose

TBD

## Requirements

### Requirement: Game mode selection screen

The application SHALL display a game launcher screen on startup instead of immediately starting a game. The launcher MUST show available game modes as selectable options.

#### Scenario: App startup shows launcher

- **WHEN** the user opens the application
- **THEN** the launcher screen MUST be displayed
- **AND** it SHALL list at least one game mode ("City Placement")
- **AND** no game SHALL be started automatically

#### Scenario: Selecting a game mode

- **WHEN** the user clicks on a game mode card
- **THEN** the selected game MUST start
- **AND** the launcher screen MUST be replaced by the game view

#### Scenario: Returning to launcher

- **WHEN** the user is in a game and clicks a back/home button
- **THEN** the launcher screen MUST be displayed again
