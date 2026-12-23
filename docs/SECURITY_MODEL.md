# Security Model

## Implemented controls

- Server-side API route validation for required fields and 1–5 score boundaries.
- `src/middleware.ts` protects the main UI and API routes with a synthetic demo-session gate; unauthenticated API calls return 401 and protected page requests redirect to `/login`.
- Demo session cookie is HTTP-only and SameSite=Lax, and is marked Secure in production mode.
- No SQL layer or interpolated query surface in the prototype.
- No secrets or plaintext passwords in source.
- Local-only persistence with explicit synthetic-data labeling.
- JSON writes use a unique temporary file followed by atomic rename, with the data file created as mode 0600.
- Archive semantics preserve historical records.
- Immutable assessment records rather than in-place rewrites.
- SHA-256 hash-linked audit events with verification endpoint and UI.
- Safe JSON responses and no unsafe HTML rendering.
- No external scanning, live telemetry, or unauthorized security testing.

## Prototype limitations

The `/login` route is a synthetic demo gate, not production authentication. Local development has a convenience fallback token; Vercel requires a server-only opaque `MISI_GUARD_DEMO_SESSION_TOKEN` and fails closed if it is absent. The public Vercel posture is read-only, so mutation endpoints are rejected before persistence. There is no password hashing, credential store, CSRF token, RBAC enforcement, rate limiting, or external identity provider. The JSON repository is not designed for concurrent multi-user writes; atomic rename reduces torn-file writes but does not provide transactions or conflict detection. These are known limitations, not security claims.

For a future deployment: use an identity provider, secure HTTP-only sessions, CSRF protection where applicable, server-side authorization policies, SQLite/PostgreSQL transactions, secret management, structured redacted logs, backups, and independent security review.
