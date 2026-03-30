## ADDED Requirements

### Requirement: Select-style inputs use custom dropdown controls
The system SHALL replace native `select` elements used by the Mahjong application with shared custom dropdown controls that match the Mahjong theme styling.

#### Scenario: Homepage filter uses custom dropdown
- **WHEN** the user opens a filter for gameplay type or Mahjong variant on the homepage
- **THEN** the system shows a custom-styled dropdown panel instead of the browser's native `select` UI
- **AND** the selected value is reflected in the filter trigger after the user makes a choice

#### Scenario: Statistics page form uses custom dropdown
- **WHEN** the user opens a selectable field such as Mahjong variant or self-draw rule on the statistics page
- **THEN** the system shows the same shared dropdown pattern used elsewhere in the application
- **AND** the chosen option is submitted as part of the form value

### Requirement: Custom dropdown controls support basic interaction states
The system SHALL support open, close, selection, and dismissal behavior for custom dropdown controls through pointer interaction and focus-aware dismissal.

#### Scenario: Dismiss an open dropdown
- **WHEN** the user clicks outside an open dropdown or completes a selection
- **THEN** the dropdown closes without leaving the control in an inconsistent state

#### Scenario: Preserve current selection state
- **WHEN** the user reopens a dropdown after selecting a value
- **THEN** the currently selected option remains identifiable in the option list
