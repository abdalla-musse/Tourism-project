# Public travel theme synchronization

Home, Tours (/packages), Destinations (/destinations), About and Contact (/contact and /enquiry) share the navy/gold navigation and footer. The original homepage imagery and styling remain; its destination navigation now opens a dedicated destination guide. The guide is independent of the live package catalog and uses clearly identified thematic imagery, not claimed destination photographs.

Tours retains catalog search, filtering, date/traveler preferences and retry behavior; no invented package data. Contact uses the existing enquiry API and reports success only after a successful request. Account and admin routes, backend, environment configuration and booking details remain unchanged. New page body copy is English, with the existing navigation language selector retained.

Before production promotion, configure the Firebase backend on the preview and verify live booking and enquiry delivery. No secret values are included.
