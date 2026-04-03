## ADDED Requirements

### Requirement: Wrong-Answer Tracking

The app persists per-city wrong-answer counts across sessions using localStorage.

#### Scenario: Recording a wrong answer

- **WHEN** the user places a pin more than 20km from the true location
- **THEN** the city's wrong-answer count is incremented in localStorage

#### Scenario: Recording a correct answer

- **WHEN** the user places a pin within 20km of the true location
- **THEN** the city's wrong-answer count is not incremented

#### Scenario: Persisting across sessions

- **WHEN** the user returns to the app after closing the browser
- **THEN** wrong-answer counts are restored from localStorage
- **AND** the weighted draw reflects the persisted counts

---

### Requirement: Storage Schema

Data is stored under a namespaced key to avoid collisions.

#### Scenario: Storage key

- **WHEN** the app reads or writes score data
- **THEN** it uses the localStorage key `geo-trainer:scores`
- **AND** the value is a JSON object mapping city `id` to `{ wrongCount: number }`

---

### Requirement: Resilience

The app handles missing or corrupt localStorage data gracefully.

#### Scenario: Missing storage data

- **WHEN** no score data exists in localStorage
- **THEN** the app initializes with all wrong counts at 0
- **AND** no error is thrown
