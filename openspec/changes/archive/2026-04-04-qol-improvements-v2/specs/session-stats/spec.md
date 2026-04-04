## ADDED Requirements

### Requirement: Session counters
The game SHALL track and display correct and wrong counts for the current session. Counters MUST reset on page reload.

#### Scenario: Correct guess increments counter
- **WHEN** the user places a pin within the correct threshold
- **THEN** the correct counter MUST increment by 1
- **AND** the header MUST display the updated count

#### Scenario: Wrong guess increments counter
- **WHEN** the user places a pin beyond the correct threshold or gives up
- **THEN** the wrong counter MUST increment by 1
- **AND** the header MUST display the updated count

#### Scenario: Counters displayed in header
- **WHEN** the game is active
- **THEN** the header MUST show correct and wrong counts (e.g. checkmark + number, cross + number)

#### Scenario: Session reset
- **WHEN** the page is reloaded
- **THEN** all session counters MUST reset to 0

### Requirement: Streak indicator
The game SHALL track and display the current streak of consecutive correct guesses.

#### Scenario: Streak increments on correct
- **WHEN** the user guesses correctly
- **THEN** the streak counter MUST increment by 1

#### Scenario: Streak resets on wrong
- **WHEN** the user guesses wrong or gives up
- **THEN** the streak counter MUST reset to 0

#### Scenario: Streak displayed in header
- **WHEN** the streak is greater than 0
- **THEN** the header MUST display the streak count with a flame/fire indicator

#### Scenario: Streak hidden when zero
- **WHEN** the streak is 0
- **THEN** the streak indicator MUST NOT be displayed in the header
