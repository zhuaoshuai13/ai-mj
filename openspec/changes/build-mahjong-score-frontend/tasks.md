## 1. App Shell And Routing

- [x] 1.1 Replace the default landing page with the Mahjong scoring homepage route and update the shared layout metadata for the new product.
- [x] 1.2 Add a shared top-right dropdown navigation that switches between `/` and `/statistics`.

## 2. Local Record Store

- [x] 2.1 Define TypeScript models for Mahjong match records, homepage filters, and derived summary metrics.
- [x] 2.2 Implement a shared client-side store that hydrates records from `localStorage`, persists new records, and exposes filter and summary selectors.

## 3. Statistics Page

- [x] 3.1 Build the statistics page form with required fields for match date, start time, end time, gameplay type, swap-three toggle, Mahjong variant, self-draw rule, score delta, and amount per point.
- [x] 3.2 Add submit handling that blocks incomplete records, saves valid records into the shared store, and confirms the new record is available for later statistics.

## 4. Homepage Dashboard

- [x] 4.1 Build the homepage summary view to show total score delta, total monetary result, and win rate from the current filtered records.
- [x] 4.2 Add homepage filters for time range, gameplay type, and Mahjong variant, and wire them to recompute the summary state.

## 5. Verification And Polish

- [x] 5.1 Add empty-state handling so the homepage shows zero-value statistics when no records match the current filters.
- [x] 5.2 Verify refresh persistence, route navigation, and summary calculations with project linting and manual browser checks.
