# Architectural Decisions

## Context API over Redux / Zustand

For this mini e-commerce app, global state is limited to the shopping cart (items, open/closed drawer). React Context combined with `useReducer` provides sufficient structure without adding a third-party dependency. The cart reducer handles add, update, remove, and hydrate actions in a predictable, testable way. Context was chosen because the state surface area is small, updates are infrequent relative to renders, and the assignment explicitly calls for Context API (React) with justification. Redux or Zustand would add boilerplate and bundle size without meaningful benefit at this scale. If the app grew to include user auth, wishlists, and inventory sync, I would migrate cart and session state to Zustand or Redux Toolkit with middleware for API side effects.

## Client-side Product Enhancement Layer

The Fake Store API returns flat product objects without color variants, sizes, brands, or sale pricing. Rather than replacing the API, I added an enhancement layer (`productEnhancements.ts`) that transforms raw API responses into rich product models. Variants are generated deterministically from product IDs so the same product always shows the same colors, sizes, and stock levels across sessions. This keeps the data-fetching layer honest (real API calls, real loading/error states) while filling the spec gaps. URL query params (`?color=Black&size=M`) drive variant selection on the detail page, making selections shareable and deep-linkable without a custom routing scheme.

## SCSS Modules with Shared Variables

Each component owns a `.module.scss` file for scoped styles. Shared design tokens (colors, spacing, breakpoints) live in `src/styles/_variables.scss` and mixins in `_mixins.scss`, imported via `@use` in each module. This avoids global class name collisions, keeps styles co-located with components, and satisfies the no-Tailwind / no-CSS-in-JS constraint. The 767px breakpoint is centralized so responsive behavior stays consistent across listing, detail, and cart views.

## What I Would Improve With More Time

1. **Server-driven variants** — Replace client-side enhancement with a proper product catalog API or GraphQL layer that returns real inventory data.
2. **Optimistic cart updates** — Currently the detail page waits for a mock async call before adding to cart. I would optimistically update the cart and roll back on failure.
3. **Image optimization** — Add lazy loading with blur placeholders and srcset for gallery images instead of relying on external Picsum URLs.
4. **Accessibility audit** — Run axe-core in CI, add focus trapping in the cart drawer, and improve screen reader announcements for cart mutations.
5. **E2E tests** — Complement unit tests with Playwright flows covering add-to-cart, variant URL persistence, and localStorage rehydration after refresh.
6. **Performance** — Code-split the product detail route and add Lighthouse CI checks with screenshots in `/docs`.
