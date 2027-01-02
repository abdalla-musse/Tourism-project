# Phase 3 — Catalog UX and accurate customer-facing data

Existing page layout, styles, hero media, navigation, package cards and tour
inventory retained. No Firebase production writes or source asset replacement.

- Catalog pages distinguish loading, errors (with retry), empty catalogs and
  no matching results. Package details distinguish missing records from downtime.
- Catalog display is derived from real server responses, not hardcoded customer
  counts, destination totals, 4.9 ratings or unsupported testimonials.
  The original testimonial area now offers travel resources and links.
- Catalog filtering tolerates incomplete legacy records; unavailable prices
  are not represented as free and cannot be booked.
- Images use a valid HTTPS source or an honest unavailable state, not invented
  destination photos or localhost links.
- Booking uses the server-owned package ID, dates and comment; it validates
  dates and preserves the package destination after sign-in.
- Phase 2 Firebase configuration remains pending. This phase does not
  simulate successful bookings or claim real database availability.

Checks: `node --test src/lib/catalog.test.mjs` exercises pure catalog functions.
The Vercel preview build verifies compilation; live Firebase flows and
cross-device interaction still require a configured isolated Firebase project.
