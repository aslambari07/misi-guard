# Test Report

Executed on 15 November 2026 in `/home/aslam/Desktop/misi-guard`.

## Automated checks

- `npm test -- --run` — PASS, 6 test files / 15 tests.
- `npm run typecheck` — PASS.
- `npm run lint` — PASS (the project uses TypeScript no-emit as its lint-equivalent gate).
- `npm run build` — PASS, all application routes compiled and generated successfully.
- `npm run test:e2e` — PASS, 7 Playwright tests on one worker: public landing, motion fallback, protected-route
  boundary, landing viewport evidence, synthetic demo flow, application viewport checks, and runtime health.
- `npm audit --omit=dev` — PASS, 0 runtime dependency vulnerabilities.
- `MISI_GUARD_READ_ONLY=true MISI_GUARD_PLAYWRIGHT_NO_DATA_FILE=1 ... tests/e2e/vercel-readonly.spec.ts` — PASS, production server verified public landing, protected API boundary, demo session, authenticated GET, mutation rejection, and deterministic seed fallback.
- `npm audit` — REVIEW REQUIRED, 6 development-tool advisories remain (3 moderate, 1 high, 2 critical); all are in the Vitest/Vite toolchain and the reported automatic fix is a major Vitest 4 upgrade.
- Runtime auth smoke — PASS: unauthenticated API 401, protected page 307 to `/login`, demo session 200, authenticated summary 200.
- Mutation validation smoke — PASS: malformed JSON, invalid asset type, invalid simulation duration, and invalid dependency reference all returned 400.

Unit coverage includes formula boundaries, score calculation, unique dependency reach, isolated assets, duplicate paths, circular graph handling, impacted-service identification, priority breakdown, score/duration input boundaries, audit-chain verification, and tamper/missing/reorder/truncation detection.

## E2E and responsive evidence

- `tests/e2e/demo.spec.ts` covers login, dashboard, assets, asset detail, dependency map, risk explanation, Identity Service Disruption simulation, Decision Center, CSV export, and audit verification.
- The responsive test checks `/dashboard`, `/assets`, `/assets/ast-identity`, `/dependency-map`, `/risk-intelligence`, `/impact-simulator`, `/decision-center`, `/audit-logs`, `/reports`, and `/settings` at 360×800, 390×844, 768×1024, 1440×900, and 1920×1080.
- The landing test checks `/` at 360×800, 390×844, 768×1024, 1440×900, and
  1920×1080, including mobile navigation, public access, CTA routing, and no
  horizontal overflow.
- Result: 7 active Playwright tests passed; the deployment boundary check is
  opt-in and passed separately in read-only mode. No horizontal overflow was detected at any
  checked route/viewport combination.
- The Playwright config intentionally uses one worker because the prototype uses
  one Next dev server and one isolated JSON persistence file; this avoids
  cross-file route-compilation and mutation races during evidence capture.
- Screenshots: `artifacts/3d-ui-upgrade/` (60 route/viewport captures, including `/assets/[id]` and `/login`). HTML report: `artifacts/playwright-report/index.html`.
- Landing screenshots: `artifacts/3d-ui-upgrade/landing-*.png`.
- E2E uses `/tmp/misi-guard-qa.json`, copied from the baseline, so the repository dataset was not reset or mutated by browser actions.
- Runtime-health coverage checks uncaught browser/page errors and failed application requests; expected Next.js dev HMR aborts are excluded as tooling noise.

## Known gaps

There is no separate relational integration-test suite and the incident/timeline module remains a placeholder. The demo session is a convenience gate, not production authentication. The Vercel mode is read-only because JSON persistence is not durable serverless storage. See `docs/FINAL_QA_REPORT.md`, `docs/SECURITY_LIMITATIONS.md`, and `docs/VERCEL_DEPLOYMENT.md`.
