# Phase 2 — Isolated Firebase configuration and deployment verification

## Verified Vercel inventory
The existing project had FIREBASE_SERVICE_ACCOUNT and FIREBASE_STORAGE_BUCKET
scoped to both Preview and Production; FIREBASE_API_KEY was missing. The old
preview was built successfully, not evidence that Firebase works.

## Configuration (owner, in dashboard; never share private keys in chat)
1. Create an isolated disposable Firebase project. Enable Authentication
   Email/Password, Cloud Firestore, and optionally Storage. Do not copy
   production customer data. Use a separate service account with only the
   permissions required by the APIs.
2. In Vercel set these keys scoped to Preview only:
   PREVIEW_FIREBASE_PROJECT_ID, PREVIEW_FIREBASE_SERVICE_ACCOUNT (Secret),
   PREVIEW_FIREBASE_API_KEY, PREVIEW_FIREBASE_STORAGE_BUCKET (optional).
   Also set FIREBASE_PROJECT_ID to the verified production project ID
   (non-secret identifier) and FIREBASE_STORAGE_BUCKET to the production bucket
   identifier if testing uploads. These two identifiers let the preview reject
   accidental same-project or same-bucket configuration.
3. Production uses FIREBASE_PROJECT_ID, FIREBASE_SERVICE_ACCOUNT (Secret),
   FIREBASE_API_KEY, FIREBASE_STORAGE_BUCKET. After an independent review
   remove preview scope from the shared production credential. Do not modify
   production or promote this branch before the Phase 1 release gates pass.
4. Keep automatic Vercel system environment variables enabled. The backend
   rejects unknown Vercel environments and does not fall back to production
   credentials in previews. Service-account project ID must match the
   configured project. Storage may be omitted; upload fails closed if absent.
5. Verify the Firebase Auth API key belongs to the same Firebase project in the
   Firebase console. An API key is not a service-account credential.
6. After setting variables, make a fresh Preview deployment. GET /api/health
   must respond 200 with firebase:true. This checks a real Firestore read and
   configuration presence, not end-to-end authentication. Test signup, password
   reset, login, token verification, and admin claims with disposable users;
   manually grant admin claims via trusted Firebase Admin tooling.
7. Review firestore.rules and storage.rules. They deny direct client access
   because the app uses a server API. These files are proposals, not deployed
   rules; check other apps using the same Firebase project before applying.
   Cloud Storage serving through GCS/IAM is separate. Verify bucket access and
   uploaded image URL with test data before release.

## Migration and release gates
Never log, copy or import old plaintext passwords. Rotate exposed credentials,
back up and audit legacy collections, migrate ownership only after identity
verification, and leave unmatched historical records admin-only. Revoke old
sessions. No data has been migrated or deleted. See PHASE1.md.

## Local checks
From backend run node --test *.test.js (19 isolated unit/mock tests).
This does not require or access external databases. A real Firebase integration
test and full Vercel smoke check are separate gates.
