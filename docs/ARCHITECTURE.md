# Architecture

## Runtime

Next.js App Router provides page routes and Node.js API routes. React client pages fetch JSON responses from API routes. Domain functions in `src/lib/` contain no UI dependencies and are directly unit tested.

## Layers

1. UI shell and pages: `src/components/` and `src/app/**/page.tsx`.
2. API boundaries: `src/app/api/**/route.ts`, with input checks and audit writes.
3. Domain services: `scoring.ts`, `graph.ts`, `priority.ts`, and `audit.ts`.
4. Persistence boundary: `store.ts` reads/writes `data/misi-guard.json`.
5. Deterministic seed: `seed.ts` and `scripts/seed.ts`.

## Data flow

`GET /api/summary` reads the snapshot, chooses the latest assessment per asset, and derives dashboard metrics. Asset and dependency mutations update the snapshot and append an audit event. Assessment generation reads the graph to calculate dependency reach, then appends a new immutable assessment. Simulation reads the same graph and persists its BFS output. Recommendation status updates are manual and audited.

## Persistence decision

SQLite/Prisma was not used in this deadline slice because the repository was empty and the goal was a working, reproducible prototype today. JSON persistence provides local durability and a simple offline demo. It is not a substitute for a transactional database under concurrent production writes; `store.ts` is the replacement seam.

## Frontend design

The interface uses a dark navy operations-console system: compact fixed sidebar, clear route hierarchy, slate cards, semantic risk states, responsive stacking, and native SVG graph rendering. There are no fake live indicators or decorative telemetry.
