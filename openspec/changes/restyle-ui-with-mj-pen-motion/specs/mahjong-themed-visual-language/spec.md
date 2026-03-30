## ADDED Requirements

### Requirement: Application uses the mj.pen Mahjong visual theme
The system SHALL restyle the homepage, statistics page, and shared application shell to follow the `mj.pen` Mahjong theme language, including a light jade-tinted background, white surface cards, soft green primary accents, subtle border lines, large rounded corners, and restrained shadow depth.

#### Scenario: Homepage adopts Mahjong theme styling
- **WHEN** the user opens the homepage
- **THEN** the page uses the Mahjong theme palette and softened card treatment instead of the current generic styling
- **AND** the metrics, filters, and empty states visually align with the `mj.pen` reference direction

#### Scenario: Statistics page adopts Mahjong theme styling
- **WHEN** the user opens the statistics page
- **THEN** the form, record list, and supporting panels use the same Mahjong theme tokens and card language
- **AND** the overall page feels visually consistent with the homepage

### Requirement: Visual tokens are shared across interactive surfaces
The system SHALL define reusable visual tokens or shared styles for Mahjong-specific colors, borders, corner radii, and surface states so that cards, chips, buttons, panels, and feedback states render consistently.

#### Scenario: Shared surfaces use the same theme rules
- **WHEN** the user compares buttons, cards, filter chips, and feedback banners across pages
- **THEN** those elements use a shared family of Mahjong theme styles rather than page-specific one-off styling
