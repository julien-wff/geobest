# score-storage Specification

## Purpose
TBD - created by archiving change geo-trainer-scaffolding. Update Purpose after archive.
## Requirements
### Requirement: Wrong-Answer Tracking

The app SHALL persist per-city wrong-answer counts across sessions using localStorage.

#### Scenario: Recording a wrong answer

- **WHEN** the user places a pin more than 20km from the true location
- **THEN** the city's wrong-answer count MUST be incremented in localStorage

#### Scenario: Recording a correct answer

- **WHEN** the user places a pin within 20km of the true location
- **THEN** the city's wrong-answer count MUST NOT be incremented

#### Scenario: Persisting across sessions

- **WHEN** the user returns to the app after closing the browser
- **THEN** wrong-answer counts MUST be restored from localStorage
- **AND** the weighted draw SHALL reflect the persisted counts

---

### Requirement: Storage Schema

Data MUST be stored under a namespaced key to avoid collisions.

#### Scenario: Storage key

- **WHEN** the app reads or writes score data
- **THEN** it MUST use the localStorage key `geo-trainer:scores`
- **AND** the value SHALL be a JSON object mapping city `id` to `{ wrongCount: number }`

---

### Requirement: Resilience

The app MUST handle missing or corrupt localStorage data gracefully.

#### Scenario: Missing storage data

- **WHEN** no score data exists in localStorage
- **THEN** the app SHALL initialize with all wrong counts at 0
- **AND** no error MUST be thrown

