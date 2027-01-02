# Phase 1 — Security and API integration (review branch)

Existing UI and tour assets are retained. Do not merge or deploy to production until the gates below pass.

- Rotate the publicly committed administrator password immediately (and wherever reused); remove the tracked environment file and coordinate history cleanup separately. History is not rewritten by this branch.
- Configure Firebase Email/Password Authentication, a valid server service-account credential, API key and storage bucket in isolated Vercel Preview environment settings; never commit secrets. Set the administrator custom claim using a privileged Firebase Admin workflow, not public signup. Revoke old sessions.
- Legacy Firestore users previously stored plaintext passwords. Do not migrate these passwords; arrange a verified recovery/re-registration flow and securely delete legacy password fields after backup and audit. New profiles are stored in the profiles collection, and old email-only bookings and issues must be migrated to verified ownerUid values before exposing them to customers. No legacy database migration is performed automatically.
- The API verifies Firebase ID tokens (including revocation). The browser stores short-lived ID tokens in session storage and revalidates them after reload. Re-login is required after token expiry. For production, assess secure cookie sessions, durable abuse/rate limits, audit logs, email verification and dependency upgrades.
- Test package CRUD, booking ownership and transitions (including concurrent writes), upload storage permission, signup/login/admin claims/reset, profiles, enquiries, support and dashboard against a disposable Firebase project. No real customer data should be used.
- Existing user dashboard component is not routed and its API is not implemented in this phase. Admin booking edits are restricted to status and comment; ownership and price cannot be edited using the generic form. Account deletion disables login and removes the profile; historical bookings are preserved.
- The old destructive seed script was disabled deliberately. Verify the current destination inventory and add packages without wiping existing records.
- Before release, fix any remaining UI/API inconsistencies and verify backend status 200 with firebase:true. Preview must not connect to production data.

Run frontend: npm ci && npm run dev. Backend: cd backend && npm ci && npm start. Vite proxies /api to port 5050. On Vercel the same-origin /api rewrites remain intact.
