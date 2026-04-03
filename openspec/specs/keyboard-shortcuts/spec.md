# keyboard-shortcuts Specification

## Purpose

TBD

## Requirements

### Requirement: Keyboard navigation for game flow

The city-placement game SHALL support keyboard shortcuts to advance through the game flow without requiring mouse clicks on buttons.

#### Scenario: Confirm guess with keyboard

- **WHEN** the user has placed a pin and presses Space or Enter
- **THEN** the guess MUST be confirmed (same as clicking "Confirm")

#### Scenario: Advance to next city with keyboard

- **WHEN** the result is displayed and the user presses Space or Enter
- **THEN** the game MUST advance to the next city (same as clicking "Next city")

#### Scenario: No action when no pin placed

- **WHEN** no pin has been placed and the user presses Space or Enter
- **THEN** nothing SHALL happen (the shortcut MUST only work when the primary action is available)
