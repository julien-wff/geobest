## MODIFIED Requirements

### Requirement: Wrong-Answer Tracking

The app SHALL persist per-city distance-weighted scores across sessions using localStorage.

#### Scenario: Recording a wrong answer

- **WHEN** the user places a pin more than 20km from the true location
- **THEN** the city's score MUST be incremented by `distanceKm / 20` in localStorage

#### Scenario: Recording a give-up

- **WHEN** the user gives up without placing a pin
- **THEN** the city's score MUST be incremented by 10 in localStorage

#### Scenario: Recording a correct answer

- **WHEN** the user places a pin within 20km of the true location
- **THEN** the city's score MUST NOT be incremented

#### Scenario: Persisting across sessions

- **WHEN** the user returns to the app after closing the browser
- **THEN** scores MUST be restored from localStorage
- **AND** the weighted draw SHALL reflect the persisted scores

### Requirement: Storage Schema

Data MUST be stored under a namespaced key to avoid collisions. The schema uses float scores instead of integer counts.

#### Scenario: Storage key and format

- **WHEN** the app reads or writes score data
- **THEN** it MUST use the localStorage key `geo-trainer:scores`
- **AND** the value SHALL be a JSON object mapping city `id` to `{ score: number }`

#### Scenario: Migration from old schema

- **WHEN** the app reads a record with `wrongCount` (old schema) instead of `score`
- **THEN** it MUST convert the value to `score = wrongCount * 5`
- **AND** the converted value MUST be used for weighting

### Requirement: Resilience

The app MUST handle missing or corrupt localStorage data gracefully.

#### Scenario: Missing storage data

- **WHEN** no score data exists in localStorage
- **THEN** the app SHALL initialize with all scores at 0
- **AND** no error MUST be thrown

### Requirement: Reset progress

The user SHALL be able to wipe all stored score data.

#### Scenario: Resetting scores

- **WHEN** the user triggers a reset from the launcher
- **THEN** the app MUST remove the `geo-trainer:scores` key from localStorage
- **AND** all city weights MUST return to baseline (score = 0)

#### Scenario: Reset confirmation

- **WHEN** the user clicks the reset button
- **THEN** a confirmation prompt MUST be shown before wiping data
