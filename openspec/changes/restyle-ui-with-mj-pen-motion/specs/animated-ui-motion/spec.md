## ADDED Requirements

### Requirement: Core interface transitions use GSAP motion
The system SHALL use GSAP-driven motion for primary interface transitions in the Mahjong application, including page entrance, key summary cards, and dropdown reveal behavior.

#### Scenario: Homepage content animates into view
- **WHEN** the user loads the homepage
- **THEN** the hero area and summary cards enter with a short, cohesive motion sequence
- **AND** the motion does not block the user from interacting with the page

#### Scenario: Custom dropdown uses animated reveal
- **WHEN** the user opens or closes a custom dropdown
- **THEN** the dropdown panel transitions with a fast GSAP animation rather than appearing abruptly

### Requirement: Motion remains efficient and respectful
The system SHALL keep animations brief, performant, and compatible with reduced-motion preferences.

#### Scenario: Reduced motion preference
- **WHEN** the user has a reduced-motion preference enabled
- **THEN** the system disables or significantly minimizes non-essential animations

#### Scenario: Data interactions remain responsive
- **WHEN** the user filters statistics or submits a record
- **THEN** any supporting animation finishes quickly enough that the result feels responsive instead of delayed
