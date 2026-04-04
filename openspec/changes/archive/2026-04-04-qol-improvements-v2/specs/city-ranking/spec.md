## ADDED Requirements

### Requirement: National population rank
Each city SHALL have a national population rank computed at load time. The rank MUST be displayed in the result overlay after a guess.

#### Scenario: Rank computation
- **WHEN** the city data is loaded
- **THEN** each city MUST be assigned a `nationalRank` based on its population relative to all other cities
- **AND** the city with the highest population MUST have rank 1

#### Scenario: Rank display in result
- **WHEN** the result overlay is shown after a guess or give-up
- **THEN** the city's national rank MUST be displayed (e.g. "3rd most populated in France")
- **AND** the rank MUST use ordinal format (1st, 2nd, 3rd, 4th, etc.)

#### Scenario: Tied populations
- **WHEN** two or more cities have identical population values
- **THEN** they MUST receive consecutive ranks (no gaps)
- **AND** the ordering among tied cities is arbitrary but stable
