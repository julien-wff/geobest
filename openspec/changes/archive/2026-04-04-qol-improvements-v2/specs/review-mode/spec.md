## ADDED Requirements

### Requirement: Review mode filters to missed cities
The game launcher SHALL offer a review mode that starts the game with only previously-missed cities in the pool.

#### Scenario: Activating review mode
- **WHEN** the user selects review mode from the launcher
- **THEN** the game MUST start with only cities that have a score greater than 0 in localStorage

#### Scenario: No missed cities available
- **WHEN** the user activates review mode but no cities have been missed yet
- **THEN** the launcher MUST display a message: "No missed cities yet. Play some rounds first!"
- **AND** the game MUST NOT start

#### Scenario: Normal mode unaffected
- **WHEN** the user starts the game in normal mode
- **THEN** all cities MUST be included in the pool regardless of score
