## ADDED Requirements

### Requirement: Application opens on the homepage
The system SHALL present the homepage as the default entry page of the Mahjong scoring application.

#### Scenario: Visit the root route
- **WHEN** the user opens the application root URL
- **THEN** the system renders the homepage summary view

### Requirement: User can switch between homepage and statistics page
The system SHALL provide a dropdown menu in the top-right corner with `首页` and `统计` entries for page navigation.

#### Scenario: Open the page menu
- **WHEN** the user clicks the top-right navigation control
- **THEN** the system shows a dropdown menu containing `首页` and `统计`

#### Scenario: Navigate to the statistics page
- **WHEN** the user chooses `统计` from the dropdown menu
- **THEN** the system navigates to the statistics page for recording Mahjong results

#### Scenario: Return to the homepage
- **WHEN** the user chooses `首页` from the dropdown menu
- **THEN** the system navigates back to the homepage summary view
