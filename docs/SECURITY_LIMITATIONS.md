# Security Limitations and QA Disclosure

MISI-GUARD is a synthetic, offline-capable competition prototype. The controls
below support a local demonstration and a deliberately read-only Vercel demo;
they do not establish production security, military deployment, standards
compliance, or authorization to access any real infrastructure.

## Findings by severity

### Critical

- A Vercel deployment fails closed unless `MISI_GUARD_DEMO_SESSION_TOKEN` is
  configured as a server-only opaque value of at least 32 characters. The
  local-development fallback is fixed for convenience and must never be used
  as an Internet-facing credential.
- The Vercel posture is read-only. This prevents non-durable JSON writes from
  being presented as reliable cloud persistence, but it does not create a
  transactional database or multi-user authorization model.
- `npm audit` reports two critical advisories in the development-only Vitest
  dependency tree (`tinypool`/`vitest`). The reported remediation is a major
  Vitest 4 upgrade. It was not applied during deadline hardening because the
  existing test stack remains functional and the vulnerable packages are not in
  the production dependency set. `npm audit --omit=dev` reports zero findings.

### High

- There is no password authentication, external identity provider, RBAC,
  CSRF-token implementation, rate limiting, account lifecycle, or security
  monitoring. The HTTP-only SameSite cookie is a synthetic demo gate only; it
  is not an identity system.
- JSON persistence is single-file and has no database transaction, file lock, or
  optimistic concurrency control. Atomic temporary-file rename reduces partial
  writes, but simultaneous writers can still lose updates.
- `npm audit` reports one high advisory in the development-only Vite/Vitest
  dependency tree. It is not present in the production dependency audit.

### Medium

- Store parse errors are converted to a generic application error, but a local
  development server can still show framework error diagnostics. Production
  deployment must use controlled error pages and redacted server logging.
- Incident records/timeline persistence is not implemented in the current
  vertical slice. PDF generation is not claimed; reports provide print-friendly
  HTML and CSV.
- The hash chain is tamper-evident only when the expected event count and head
  hash are stored outside the mutable event list. A privileged administrator
  who can rewrite the events and anchors can rewrite the complete chain.

### Low

- The development server emits a Next.js cross-origin warning for Playwright's
  `127.0.0.1` origin. It does not appear in the production build and did not
  cause a viewport or E2E failure.
- The current `npm lint` script is a TypeScript no-emit check rather than a
  separate ESLint policy.

## Implemented hardening

- Protected UI/API route gate in `src/middleware.ts`.
- JSON object validation and bounded text on mutations.
- Integer score validation 1–5 and simulation duration validation 0–168 hours.
- Asset/service/dependency/assessment reference validation.
- Server-generated UUID identifiers for new records.
- Atomic JSON writes, restrictive file modes, and no request-controlled file
  path.
- Audit chain verification for content changes, reordered events, truncation
  when an external head anchor is available, missing events, and count mismatch.
- Production-dependency audit is clean.
- Vercel/read-only mode rejects non-authentication API mutations with `405` and
  prevents the JSON store from writing even if a route is called directly.
- If the JSON file is unavailable in a serverless bundle, the deterministic
  synthetic seed is generated in memory instead of attempting a write.

## Required posture

The documented Vercel mode is suitable only for a public synthetic competition
demo. Do not claim it is production-ready. A real deployment would require a
real identity/session system, server-side authorization, CSRF strategy, secret
management, rate limiting, transactional persistence, backups, redacted
logging, dependency upgrade policy, threat-led penetration testing, and
independent security review.
