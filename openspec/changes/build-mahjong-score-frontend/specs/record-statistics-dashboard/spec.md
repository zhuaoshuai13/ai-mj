## ADDED Requirements

### Requirement: Homepage shows Mahjong performance summary
The system SHALL use the filtered Mahjong match records to display a homepage summary that includes total score delta, total monetary result, and win rate.

#### Scenario: Show summary for existing records
- **WHEN** the homepage loads and there are saved match records matching the current filters
- **THEN** the system displays the summed score delta across those records
- **AND** the system displays the summed monetary result based on `score delta * money value per point` for each record
- **AND** the system displays the win rate for those records

#### Scenario: Show empty summary state
- **WHEN** the homepage loads and no saved match records match the current filters
- **THEN** the system displays zero-value statistics
- **AND** the win rate is shown as `0%`

### Requirement: User can filter statistics by time and rules
The system SHALL allow the user to filter homepage statistics by time range, gameplay type, and Mahjong variant.

#### Scenario: Filter by time range
- **WHEN** the user applies a start and end time range
- **THEN** the homepage summary recalculates using only match records within that range

#### Scenario: Filter by gameplay type and Mahjong variant
- **WHEN** the user selects a gameplay type or Mahjong variant filter
- **THEN** the homepage summary recalculates using only records that match the selected values

### Requirement: Win rate uses filtered match outcomes
The system SHALL calculate win rate as the number of filtered match records with a positive score delta divided by the total number of filtered match records.

#### Scenario: Calculate win rate from mixed results
- **WHEN** the filtered result set contains both winning and non-winning match records
- **THEN** the system computes the win rate using only records with a score delta greater than zero as wins

#### Scenario: No filtered records
- **WHEN** the filtered result set is empty
- **THEN** the system displays the win rate as `0%`
