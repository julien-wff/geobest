# give-up Specification

## Purpose

TBD

## Requirements

### Requirement: Give up on current city

The user SHALL be able to give up on the current city if they do not know its location. Giving up MUST count as a failure in the scoring system.

#### Scenario: Giving up during guessing

- **WHEN** the user clicks the "Give up" button during the guessing phase
- **THEN** the game MUST transition to the result phase
- **AND** the true city location MUST be revealed on the map
- **AND** the result MUST display a "Gave up" verdict
- **AND** no guess pin or distance line SHALL be shown
- **AND** the city's `wrongCount` MUST be incremented in storage

#### Scenario: Give up with keyboard

- **WHEN** the user presses Escape during the guessing phase
- **THEN** the give-up action MUST be triggered (same as clicking "Give up")

#### Scenario: Give up not available during results

- **WHEN** the result phase is active
- **THEN** the "Give up" button MUST NOT be visible
