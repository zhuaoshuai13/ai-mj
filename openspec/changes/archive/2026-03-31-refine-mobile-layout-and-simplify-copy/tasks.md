## 1. Mobile Layout Fixes

- [x] 1.1 Tighten the shared form/input layout rules so date and date-time controls stay within their cards on narrow iPhone widths.
- [x] 1.2 Update the statistics-page time section spacing and container sizing to remove horizontal overflow while preserving native date/time inputs.
- [x] 1.3 Review the homepage filter area and other shared cards for narrow-screen spacing regressions introduced by the tighter mobile layout.

## 2. Record Model Simplification

- [x] 2.1 Remove gameplay type from the statistics-page form UI and submission flow.
- [x] 2.2 Update shared Mahjong record/filter types and summary logic so gameplay type becomes a legacy ignored field rather than an active input or filter.
- [x] 2.3 Remove the homepage gameplay-type filter control and keep statistics filtering limited to time range and Mahjong variant.

## 3. Copy Density Reduction

- [x] 3.1 Shorten the homepage hero, filter, and empty-state copy so the main stats remain the visual focus.
- [x] 3.2 Shorten the statistics-page hero, form section headings, and supporting helper text for a cleaner mobile reading rhythm.

## 4. Verification

- [x] 4.1 Verify legacy cached records still load and participate in summaries after gameplay type is removed from the active UI.
- [x] 4.2 Validate the updated UI with linting, build, and mobile-width visual checks focused on iOS date/time inputs and reduced copy density.
