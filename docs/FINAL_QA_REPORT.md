# MISI-GUARD Final Competition QA Report

Date: 15 November 2026 (WIB)  
Workspace: `/home/aslam/Desktop/misi-guard`  
Dataset: `Unit Operasi Digital — Simulation Environment` (synthetic)

## A. Final verdict

**PARTIALLY READY** — the five priority capabilities are demonstrable and the
automated unit, E2E, responsive, typecheck, and production-build gates pass. The
prototype is not production-ready because the login is a local demo gate, JSON
persistence is single-user, full audit still contains development-tool
advisories, and incidents/timeline plus full submission media are incomplete.

## B. Security findings

- API and protected UI routes are now gated by `src/middleware.ts`.
- Unauthenticated `/api/summary` returned 401; unauthenticated `/dashboard`
  returned 307 to `/login?next=%2Fdashboard`; demo login returned 200.
- Four invalid mutation requests returned 400: non-object JSON, invalid asset
  type, negative simulation duration, and invalid dependency reference.
- No request accepts a client-controlled filesystem path. Persistence uses a
  server-only path and atomic temp-file rename; `data/misi-guard.json` was mode
  0600 during QA.
- IDs are generated with UUIDs, references are checked against the snapshot,
  and archived assets cannot be used as active dependency/simulation targets.
- Remaining security limitations are documented in
  [`docs/SECURITY_LIMITATIONS.md`](SECURITY_LIMITATIONS.md): synthetic demo
  session, no password/RBAC/CSRF/rate limiting, and no multi-writer transaction.

## C. Test results

| Check | Result |
|---|---|
| `npm test -- --run` | PASS — 6 files, 15 tests |
| `npm run typecheck` | PASS |
| `npm run lint` | PASS — TypeScript no-emit gate |
| `npm run test:e2e` | PASS — 7 active tests on one worker; the deployment-boundary test is opt-in and passed separately in production read-only mode with a missing JSON path |
| `npm run build` | PASS — all application routes compiled |
| Runtime auth/mutation smoke | PASS — 401/307/200 and invalid mutations 400 |
| Incident CRUD integration suite | NOT COMPLETE — module remains placeholder |

## D. Responsive viewport results

The Playwright suite checked the public landing page and protected application
pages at all five requested viewport sizes:

- Landing 360×800 — PASS, no horizontal overflow.
- Landing 390×844 — PASS, no horizontal overflow.
- Landing 768×1024 — PASS, no horizontal overflow.
- Landing 1440×900 — PASS, no horizontal overflow.
- Landing 1920×1080 — PASS, no horizontal overflow.

- 360×800 — PASS, no horizontal overflow.
- 390×844 — PASS, no horizontal overflow.
- 768×1024 — PASS, no horizontal overflow.
- 1440×900 — PASS, no horizontal overflow.
- 1920×1080 — PASS, no horizontal overflow.

It also captured full-page screenshots for each route. See
[`artifacts/3d-ui-upgrade/`](../artifacts/3d-ui-upgrade/) and the HTML report at
[`artifacts/playwright-report/index.html`](../artifacts/playwright-report/index.html).

## E. Build and dependency audit

- `npm install` — PASS.
- `npm audit --omit=dev` — PASS, 0 vulnerabilities.
- `npm audit` — 6 findings remain: 3 moderate, 1 high, and 2 critical in the
  Vitest/Vite development toolchain. The available automatic fix requires
  `vitest@4.1.12` (major). No Next.js major upgrade or forced audit fix was run.
- `npm run build` — PASS.

## F. Risk-engine verification

The formula remains unchanged:

`Likelihood = CEILING((Exposure + Vulnerability) / 2)`  
`Impact = CEILING((0.7 × Criticality) + (0.3 × Dependency Reach))`  
`Risk Score = Likelihood × Impact × 4`

Verified unit boundaries: 24/25, 44/45, and 69/70 classification transitions;
integer input range 1–5; isolated asset reach 1; duplicate downstream assets
counted once; and deterministic explanation/model version.

Seeded sample: Operational Database has Exposure 5, Vulnerability 5,
Criticality 5, Dependency Reach 3, producing Likelihood 5, Impact 5, Risk Score
100, and `CRITICAL` under `MISI-RISK-1.0`. The UI screenshot shows the same
breakdown and explanation.

## G. Simulation verification

The seeded Identity Service Disruption traversal produced:

- 5 impacted assets.
- 2 impacted services.
- 7 dependency paths.
- Aggregate criticality 29.
- 6 critical downstream nodes.

The seeded Backup Infrastructure Failure produced 4 impacted assets, 2 services,
6 paths, and aggregate criticality 27. BFS uses sorted dependency IDs, a visited
set, unique node IDs, and terminates safely on cycles. Simulations append records
and audit events; they do not alter operational asset status. The E2E flow ran the
identity scenario against an isolated temporary dataset.

## H. Audit integrity verification

- Baseline API verification: `{ valid: true, checked: 5 }`.
- Unit tests detect changed event content, missing first event, reordered events,
  and tail truncation when an expected count/head anchor is supplied.
- Snapshot metadata stores `auditEventCount` and `auditHeadHash` to make silent
  tail deletion detectable.
- Limitation: a privileged database administrator can rewrite both events and
  anchors. The chain is tamper-evident within its stated threat model, not an
  independent write-once ledger.

## I. Screenshot evidence paths

Required submission views are available at:

- [`desktop-1440x900-dashboard.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-dashboard.png)
- [`desktop-1440x900-assets.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-assets.png)
- [`desktop-1440x900-dependency-map.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-dependency-map.png)
- [`desktop-1440x900-risk-intelligence.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-risk-intelligence.png)
- [`desktop-1440x900-impact-simulator.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-impact-simulator.png)
- [`desktop-1440x900-decision-center.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-decision-center.png)
- [`desktop-1440x900-audit-logs.png`](../artifacts/3d-ui-upgrade/desktop-1440x900-audit-logs.png)

Public landing-page evidence:

- [`landing-360x800.png`](../artifacts/3d-ui-upgrade/landing-360x800.png)
- [`landing-390x844.png`](../artifacts/3d-ui-upgrade/landing-390x844.png)
- [`landing-768x1024.png`](../artifacts/3d-ui-upgrade/landing-768x1024.png)
- [`landing-1440x900.png`](../artifacts/3d-ui-upgrade/landing-1440x900.png)
- [`landing-1920x1080.png`](../artifacts/3d-ui-upgrade/landing-1920x1080.png)

Evidence exists for the same checked routes, including asset detail, at
360×800, 390×844, 768×1024, 1440×900, and 1920×1080.

## J. Remaining limitations

- Local fallback/session-token demo gate is not real authentication.
- No RBAC, CSRF token, rate limiting, password storage, or external identity
  provider.
- JSON persistence is not a concurrent production database.
- Incidents/timeline and full report PDF are incomplete/not claimed.
- Full dev dependency audit is non-zero until a compatible Vitest major upgrade
  is evaluated.
- No public deployment URL, thumbnail, video, or slide deck was generated.
- Vercel deployment instructions and environment-variable requirements are in
  [`docs/VERCEL_DEPLOYMENT.md`](VERCEL_DEPLOYMENT.md); no deployment URL is
  claimed until a human deploys and verifies it.
- The Superdesign draft workspace was created, but automated draft generation was
  unavailable because the configured design-generation account had insufficient
  credits; the implemented page is the verified repository artifact.

## K. Exact commands to run the demo

```bash
npm install
npm run seed                 # optional deterministic synthetic reset
npm run dev
```

Open `http://localhost:3000/` to see the public landing page. Select **Explore
Demo** or open `/login`, choose **Masuk ke demo environment**, then follow
[`docs/DEMO_SCRIPT.md`](DEMO_SCRIPT.md). Quality gates:

```bash
npm test -- --run
npm run typecheck
npm run lint
npm run test:e2e
npm run build
npm audit --omit=dev
```

For an isolated final evidence run while another development server is active,
use `MISI_GUARD_PLAYWRIGHT_PORT=3001 MISI_GUARD_PLAYWRIGHT_PRODUCTION=1 npm run test:e2e`.

## L. Competition submission checklist

- [x] Synthetic dataset and five core capabilities.
- [x] Executive dashboard and audit verification.
- [x] Explainable formula and deterministic BFS evidence.
- [x] Unit tests, E2E flow, responsive checks, build evidence.
- [x] Screenshot evidence generated by Playwright.
- [x] Public landing page at `/` with responsive evidence, route-safe demo CTAs,
  metadata, and responsible-use disclosure.
- [x] Demo script and technical limitation disclosure.
- [ ] Public project URL/deployment artifact.
- [ ] Thumbnail, video, and slide deck.
- [ ] Full incident/timeline module.
- [ ] Production authentication, authorization, CSRF, and transactional database.

Do not describe this prototype as officially deployed, military-endorsed,
real-time, or production-ready.

## M. Public landing page verification

- `/` returns a public 200 response without a session and does not render the
  protected application shell.
- `/login` remains the demo entry point and `/dashboard` remains protected.
- Landing statistics and feature panels are derived server-side from the current
  synthetic JSON snapshot, including asset count, dependency count, risk example,
  simulation result, and recommendation queue.
- Root metadata includes title, description, Open Graph, and Twitter card fields;
  `NEXT_PUBLIC_SITE_URL` can be supplied for deployment-specific canonical base
  URLs. Production metadata does not fall back to localhost.
- Evidence: `artifacts/3d-ui-upgrade/landing-*.png`.
