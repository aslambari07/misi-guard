# MISI-GUARD Vertical Slice Design

## Intent

Build a competition-grade, offline-capable prototype that proves MISI-GUARD's differentiator: connecting asset criticality, dependency relationships, explainable risk scoring, deterministic impact simulation, and traceable mitigation decisions for a fictional organization.

## Goals

- Deliver a working Bahasa Indonesia operations console for the five deadline-critical capabilities.
- Keep risk scoring, graph traversal, priority ranking, and audit hashing deterministic and independently testable.
- Use synthetic seed data that demonstrates multi-hop impacts and is clearly labelled as a simulation environment.
- Provide enough surrounding dashboard and audit context to make the vertical slice demonstrable.

## Non-goals

- Real-world network scanning, live telemetry, autonomous response, classified data, or military deployment claims.
- A production identity provider, multi-tenant deployment, or cloud infrastructure.
- Full PDF generation, external threat-intelligence feeds, or exhaustive enterprise administration under the deadline.

## Anti-goals

- Decorative dashboard controls that do not change state.
- Random or opaque “AI” risk output.
- Overwriting historical assessments or audit events.
- Making synthetic scenarios look like real incidents.

## Constraints and decisions

- The repository is empty and there is no existing package manager, framework, database, or test setup.
- Use Next.js App Router, React, TypeScript, and CSS modules/global CSS for the frontend. Avoid unnecessary UI dependencies; use Lucide icons and native SVG for the graph.
- Use a server-side JSON repository at `data/misi-guard.json` for fast local persistence. It is an explicit prototype trade-off and is isolated behind repository functions so SQLite/Prisma can replace it later without changing domain services.
- Use API routes for mutations and server-side store access. Client pages fetch real records from those routes.
- Seed 20 fictional assets, 5 services, 20+ dependencies, assessments, scenarios, recommendations, and audit events deterministically.
- Support archive semantics rather than destructive deletion.

## Approaches considered

1. Next.js + Prisma + SQLite: best long-term relational fit, but adds migration/native dependency risk on a deadline day.
2. Next.js + typed JSON repository: chosen because it provides real persistence, fast setup, deterministic behavior, and a clean upgrade boundary.
3. Static/in-memory demo: rejected because it cannot prove persistence, history, or auditability.

## Core behavior

The domain layer will expose pure functions for likelihood, impact, risk classification, dependency reach, BFS impact traversal, recommendation priority, and SHA-256 hash-chain verification. `Dependency.sourceId` points from a dependency node to the node that depends on it, so downstream traversal follows outgoing edges. Duplicate downstream nodes count once; cycles are guarded by a visited set.

Risk assessments are immutable historical records with model version `MISI-RISK-1.0`. Simulations are immutable runs with impacted nodes and dependency paths. Recommendations link to a finding/asset and expose their priority breakdown; status updates are manual and audited.

## UX direction

Use the MISI-GUARD dark operations-console visual system: navy/slate surfaces, green/teal trust signals, compact data density, semantic risk colors, restrained motion, responsive sidebar, and clear disclosure that the data is synthetic/hypothetical.

## Definition of done for this slice

- Dashboard, Assets, Dependency Map, Risk Intelligence, Impact Simulator, Decision Center, and Audit Logs routes work.
- Asset create/archive, risk assessment, simulation execution, recommendation status update, and audit verification all work through API routes.
- Unit tests cover formulas, boundaries, graph traversal/cycles/duplicates, priority scoring, and audit tamper detection.
- Typecheck, lint-equivalent checks, tests, and production build run successfully or any failure is reported honestly.
- Documentation includes startup, methodology, algorithms, security assumptions, testing, demo script, and competition positioning.
