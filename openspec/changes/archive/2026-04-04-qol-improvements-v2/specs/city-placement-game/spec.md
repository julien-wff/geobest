## REMOVED Requirements

### Requirement: City Labels Toggle
**Reason**: City labels are now hidden by default via the Mapbox style. The toggle is dead code.
**Migration**: Remove `showLabels` state, toggle UI, and the `showLabels` prop from Map component. Remove the `Layer` element that hides place labels.

## MODIFIED Requirements

### Requirement: Pin Placement

The user SHALL interact with the map to place a guess pin. Clicking the map MUST immediately place the pin and confirm the guess in a single action.

#### Scenario: Placing a pin auto-confirms

- **WHEN** the user clicks anywhere on the map during the guessing phase
- **THEN** a pin MUST be placed at the clicked coordinates
- **AND** the guess MUST be immediately confirmed (no separate confirm step)
- **AND** the true location pin MUST be revealed on the map
- **AND** the map MUST zoom and pan so both the guess pin and the true city pin are visible
- **AND** a line SHALL be drawn between the guess pin and the true location
- **AND** the distance in kilometers MUST be displayed
- **AND** the elapsed time since the city was shown MUST be displayed
- **AND** the city's population SHALL be displayed, formatted as `1.2M` for millions or `348k` for thousands

### Requirement: Weighted City Selection

Cities the user has placed incorrectly MUST be drawn more frequently, weighted by distance error. Cities shown in the last 10 rounds MUST be excluded.

#### Scenario: Distance-weighted draw

- **WHEN** the game draws the next city
- **THEN** cities with a higher accumulated score SHALL have a proportionally higher chance of being selected
- **AND** cities with no wrong answers MUST still have a baseline chance of appearing
- **AND** the weight for each city SHALL be `1 + score` where score is the accumulated distance-weighted penalty

#### Scenario: Recent city exclusion

- **WHEN** the game draws the next city
- **THEN** the last 10 cities shown MUST be excluded from the candidate pool
- **AND** if the pool minus exclusions has fewer candidates than needed, the exclusion window MUST shrink

### Requirement: Responsive layout

The game MUST be fully usable on mobile devices with touch interaction. On mobile, the prompt bar MUST appear at the bottom of the screen.

#### Scenario: Mobile viewport

- **WHEN** the game is viewed on a screen narrower than 640px
- **THEN** the layout MUST adapt to use the full viewport width
- **AND** the prompt bar (city name + Give up button) MUST be positioned at the bottom of the viewport
- **AND** the result overlay MUST appear as a bottom sheet
- **AND** all buttons MUST be touch-friendly (minimum 44px tap target)

#### Scenario: Desktop viewport

- **WHEN** the game is viewed on a screen wider than 640px
- **THEN** the prompt bar MUST remain below the header at the top of the viewport
- **AND** the layout MUST use the standard desktop arrangement

### Requirement: Minimum zoom on result

When showing the result, the map MUST enforce a minimum viewing area of approximately 100km across, even when the guess is very close to the true location.

#### Scenario: Close guess zoom limit

- **WHEN** the result is shown and the guess pin is within 50km of the true pin
- **THEN** the map MUST NOT zoom in beyond a level that shows approximately 100km across
- **AND** both pins MUST remain visible within the viewport

#### Scenario: Far guess zoom behavior

- **WHEN** the result is shown and the guess pin is more than 50km from the true pin
- **THEN** the map MUST zoom to fit both pins with padding as before

### Requirement: Haptic feedback

The game SHALL provide haptic feedback on mobile devices when a guess result is revealed.

#### Scenario: Correct guess vibration

- **WHEN** the user guesses correctly on a device that supports vibration
- **THEN** the device MUST vibrate briefly (single short pulse)

#### Scenario: Wrong guess vibration

- **WHEN** the user guesses wrong or gives up on a device that supports vibration
- **THEN** the device MUST vibrate with a distinct pattern (multiple short pulses)

#### Scenario: Unsupported device

- **WHEN** the device does not support the vibration API
- **THEN** no error MUST be thrown and the game MUST continue normally
