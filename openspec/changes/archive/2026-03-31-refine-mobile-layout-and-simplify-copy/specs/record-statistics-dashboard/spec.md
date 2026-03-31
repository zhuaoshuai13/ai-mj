## MODIFIED Requirements

### Requirement: User can filter statistics by time and rules
The system SHALL allow the user to filter homepage statistics by time range and Mahjong variant. The homepage MUST NOT present gameplay type as an active filter dimension.

#### Scenario: Filter by time range
- **WHEN** the user applies a start and end time range
- **THEN** the homepage summary recalculates using only match records within that range

#### Scenario: Filter by Mahjong variant
- **WHEN** the user selects a Mahjong variant filter
- **THEN** the homepage summary recalculates using only match records that match the selected Mahjong variant

#### Scenario: Homepage no longer filters by gameplay type
- **WHEN** the user opens the homepage filter area
- **THEN** the available filters include time range and Mahjong variant
- **AND** no gameplay type filter control is shown
