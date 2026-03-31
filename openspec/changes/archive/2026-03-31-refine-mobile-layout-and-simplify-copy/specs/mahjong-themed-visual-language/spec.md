## MODIFIED Requirements

### Requirement: Application uses the mj.pen Mahjong visual theme
The system SHALL restyle the homepage, statistics page, and shared application shell to follow the `mj.pen` Mahjong theme language, including a light jade-tinted background, white surface cards, soft green primary accents, subtle border lines, large rounded corners, and restrained shadow depth. The system MUST also keep narrow mobile layouts visually stable by preventing form controls from overflowing their card containers, and it MUST reduce repetitive supporting copy so the primary numbers, labels, and actions remain the visual focus.

#### Scenario: Homepage adopts a lighter Mahjong-themed summary layout
- **WHEN** the user opens the homepage on a mobile device
- **THEN** the page uses the Mahjong theme palette and softened card treatment instead of the current generic styling
- **AND** the metrics, filters, and empty states visually align with the `mj.pen` reference direction
- **AND** the supporting copy is shorter and less repetitive than the previous version

#### Scenario: Statistics page remains visually stable on narrow iPhone widths
- **WHEN** the user opens the statistics page on a narrow mobile viewport such as iPhone Safari
- **THEN** the form, record list, and supporting panels use the same Mahjong theme tokens and card language
- **AND** the date and date-time controls remain fully contained within their parent cards without horizontal overflow
- **AND** the overall page feels visually lighter because helper text and headings are reduced to the essential content
