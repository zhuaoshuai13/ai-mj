## MODIFIED Requirements

### Requirement: User can record a Mahjong result
The system SHALL allow the user to create a Mahjong match record from the statistics page with the following fields: match date, start time, end time, whether "swap three tiles" is enabled, Mahjong variant, self-draw scoring rule, score delta, and money value per point. The start time and end time MUST support year-month-day hour-minute precision. The Mahjong variant MUST support `经典换缺` and `幺鸡麻将`. The self-draw scoring rule MUST support `加底` and `加倍`. The statistics-page form MUST NOT require or display a gameplay type input field. On narrow mobile screens, the date and date-time inputs MUST stay within the bounds of their containing card.

#### Scenario: Save a complete match record
- **WHEN** the user fills in every required field and submits the form
- **THEN** the system saves a new match record with all entered values except gameplay type
- **AND** the saved record is included in subsequent statistics calculations

#### Scenario: Prevent incomplete records
- **WHEN** the user attempts to submit the form with missing required fields
- **THEN** the system does not create the match record
- **AND** the user can identify which required values still need to be filled in

#### Scenario: Mobile time controls stay within the form card
- **WHEN** the user opens the statistics page on a narrow mobile viewport
- **THEN** the match date, start time, and end time controls remain fully visible within the form card
- **AND** the user does not need horizontal scrolling to review or edit them

### Requirement: Match records persist in front-end cache
The system SHALL persist saved Mahjong match records in front-end browser storage without requiring a backend service. The system MUST continue to restore previously saved records even if older cached entries still include a legacy gameplay type field.

#### Scenario: Restore records after refresh
- **WHEN** the user reloads the application after saving one or more match records
- **THEN** the system restores the saved records from local browser storage
- **AND** the restored records remain available for statistics and display

#### Scenario: Restore legacy cached records
- **WHEN** the browser storage contains older match records that still include a gameplay type value
- **THEN** the system restores those records successfully
- **AND** the legacy field does not block the record from appearing in summaries or lists
