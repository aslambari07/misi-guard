# MISI-GUARD

Mission-Aware Cyber Risk Intelligence & Decision Support System.

MISI-GUARD is an offline-capable cybersecurity decision-support prototype for the **Unit Operasi Digital — Simulation Environment**, a fully synthetic organization. It connects:

`Asset → Dependency → Exposure → Risk → Impact → Decision → Audit`

The differentiator is mission-aware prioritization: the system explains why an asset matters by showing what depends on it, what could be affected, and which decision should come first.

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run seed
npm run dev
```

Open `http://localhost:3000/` for the public product landing page. Select
**Explore Demo** or open `/login` to enter the local demo gate; no external
account or network connection is required. `npm run seed` deterministically
restores 20 assets, 5 services, 28 dependencies, 3 prepared scenarios,
historical assessments, recommendations, and a valid audit chain.

Useful checks:

```bash
npm test -- --run
npm run test:e2e
npm run typecheck
npm run lint
npm run build
```

The Playwright suite starts an isolated server backed by a temporary copy of the
synthetic JSON dataset, so the browser demo does not mutate the prepared baseline.
Evidence screenshots are written to `artifacts/screenshots/` and the HTML report
to `artifacts/playwright-report/`.
Landing-page screenshots are written to `artifacts/landing-screenshots/`.

## Core routes

- `/` — public MISI-GUARD landing page with product overview and demo CTAs.
- `/login` — local demo session entry point.
- `/dashboard` — executive posture overview and recommended decisions.
- `/assets` — searchable asset inventory with create/archive semantics.
- `/dependency-map` — persisted asset/service graph with node inspection and connected highlighting.
- `/risk-intelligence` — transparent MISI-RISK-1.0 calculations and immutable assessment history.
- `/impact-simulator` — deterministic BFS impact simulation with paths and criticality weighting.
- `/decision-center` — formula-backed mitigation priority and manual status updates.
- `/audit-logs` — SHA-256 hash-linked audit chain verification.
- `/reports` — print-friendly executive report and asset CSV export.
- `/settings` — methodology, security controls, assumptions, and limitations.

## Demo identity and safety

This is a research and demonstration prototype. It is not deployed to, endorsed by, or connected to TNI AD or any operational military infrastructure. It performs no network scanning, live detection, external threat intelligence lookup, or autonomous remediation. The dataset is synthetic and all scenarios are hypothetical.

## Architecture note

The implementation uses Next.js App Router, React, TypeScript, native SVG, Lucide icons, Vitest, and a typed JSON repository at `data/misi-guard.json`. The repository is deliberately isolated behind `src/lib/store.ts` so SQLite/Prisma can replace it in a future deployment without changing the domain engine.

## Vercel public demo

For a public competition deployment, use the documented read-only posture in
[`docs/VERCEL_DEPLOYMENT.md`](docs/VERCEL_DEPLOYMENT.md). Set
`MISI_GUARD_DEMO_SESSION_TOKEN`, `MISI_GUARD_READ_ONLY=true`, and
`NEXT_PUBLIC_SITE_URL` in Vercel. The public mode never persists mutations; if
the local JSON snapshot is unavailable, it builds the same deterministic
synthetic seed in memory. This is not production authentication or a durable
multi-user database.

## Documentation

See `docs/` for architecture, data model, formulas, dependency algorithm, security model, threat model, test report, demo script, competition positioning, assumptions, and attribution.
