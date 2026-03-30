## 1. Theme Foundation

- [x] 1.1 Extract the key Mahjong theme tokens from `mj.pen` into shared global CSS variables and reusable surface styles.
- [x] 1.2 Restyle the shared app shell, navigation, cards, buttons, chips, and feedback surfaces so the base UI matches the `mj.pen` direction.

## 2. Custom Dropdown Components

- [x] 2.1 Build a shared custom dropdown/select component that supports selected state, open/close behavior, outside-click dismissal, and themed option rendering.
- [x] 2.2 Replace the homepage filter dropdowns and statistics-page select fields with the new custom dropdown component.

## 3. Page Restyling

- [x] 3.1 Update the homepage layout and stat cards to follow the `mj.pen` visual hierarchy, spacing, and card treatment.
- [x] 3.2 Update the statistics page form and recent-record list to use the new Mahjong theme styling consistently across sections.

## 4. GSAP Motion

- [x] 4.1 Add `gsap` to the project and wire it into client-only animation entry points for homepage and dropdown interactions.
- [x] 4.2 Implement restrained GSAP animations for page entrance, summary-card reveal, dropdown open/close, and lightweight success-feedback transitions.
- [x] 4.3 Add reduced-motion handling so non-essential animations are disabled or minimized when the user prefers reduced motion.

## 5. Verification

- [ ] 5.1 Verify the custom dropdown behavior across homepage filters and statistics-page form selections.
- [ ] 5.2 Validate the final UI refresh and motion layer with linting, build, and manual visual checks against the `mj.pen` direction.
