## MODIFIED Requirements

### Requirement: Keyboard navigation for game flow

The city-placement game SHALL support keyboard shortcuts to advance through the game flow. Since map clicks auto-confirm, the confirm shortcut is removed.

#### Scenario: Advance to next city with keyboard

- **WHEN** the result is displayed and the user presses Space or Enter
- **THEN** the game MUST advance to the next city (same as clicking "Next city")

#### Scenario: Give up with keyboard

- **WHEN** the user is in the guessing phase and presses Escape
- **THEN** the game MUST give up on the current city (same as clicking "Give up")

## REMOVED Requirements

### Requirement: Confirm guess with keyboard (Space/Enter during guessing)
**Reason**: Auto-confirm on map click removes the confirm step entirely. There is no longer a confirm action to trigger via keyboard.
**Migration**: Remove the Space/Enter → confirm handler during the guessing phase. Keep Space/Enter → next during the result phase.
