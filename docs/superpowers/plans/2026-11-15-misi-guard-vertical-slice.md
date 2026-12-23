# MISI-GUARD Vertical Slice Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Deliver a tested, demonstrable MISI-GUARD prototype centered on asset intelligence, dependency analysis, explainable risk, deterministic impact simulation, and traceable decisions.

**Architecture:** Next.js App Router with TypeScript, a typed server-side JSON repository, pure domain services, and API routes consumed by responsive client pages. Native SVG renders the dependency graph to avoid a dependency-heavy canvas under the deadline; the graph still comes from persisted relationships and powers simulation.

**Tech Stack:** Next.js, React, TypeScript, CSS, Lucide React, Vitest, Zod-like boundary validation implemented with explicit guards, Node crypto SHA-256.

**Spec:** `docs/superpowers/specs/2026-11-15-misi-guard-vertical-slice-design.md`

## Global Constraints

- Primary language is Bahasa Indonesia with standard English cybersecurity terms where useful.
- Data is fictional, synthetic, and clearly labelled as a simulation environment.
- Risk model is transparent, deterministic, and versioned as `MISI-RISK-1.0`.
- Do not claim real-world military deployment, live telemetry, network scanning, or autonomous defense.
- Archive assets instead of destructive deletion.
- Every mutation is auditable and historical risk assessments remain immutable.

## Review Focus

- Duplicate downstream nodes must count once in dependency reach and simulation impact totals; tests in Task 1.
- Circular dependency graphs must terminate and preserve unique paths; tests in Task 1.
- Risk classification boundaries 24/25, 44/45, 69/70 must be exact; tests in Task 1.
- Audit chain verification must detect tamper, missing, and reordered events; tests in Task 1.
- Mutating API routes must reject malformed input and write audit events; integration smoke checks in Task 2.

### Task 1: Foundation Domain Engine

**Files:**
- Create: `package.json`, `tsconfig.json`, `vitest.config.ts`, `next.config.ts`, `.gitignore`
- Create: `src/lib/types.ts`, `src/lib/scoring.ts`, `src/lib/graph.ts`, `src/lib/priority.ts`, `src/lib/audit.ts`, `src/lib/seed.ts`, `src/lib/store.ts`
- Test: `src/lib/__tests__/scoring.test.ts`, `src/lib/__tests__/graph.test.ts`, `src/lib/__tests__/audit.test.ts`

**Interfaces:**
- Produces pure functions `calculateRiskInputs`, `calculateDependencyReach`, `traverseImpact`, `calculatePriority`, `appendAuditEvent`, and `verifyAuditChain` for every later task.

- [ ] Write failing unit tests for formulas, boundaries, duplicate/cycle traversal, priority breakdown, and audit tamper detection.
- [ ] Run `npm test -- --run` and confirm tests fail because domain modules do not exist.
- [ ] Implement typed domain functions and seed dataset behind a JSON repository.
- [ ] Run the unit suite and confirm all domain tests pass.

### Task 2: Persistence and API Vertical Slice

**Files:**
- Create: `data/misi-guard.json`, `scripts/seed.ts`
- Create: `src/app/api/summary/route.ts`, `src/app/api/assets/route.ts`, `src/app/api/assets/[id]/route.ts`, `src/app/api/dependencies/route.ts`, `src/app/api/assessments/route.ts`, `src/app/api/simulations/route.ts`, `src/app/api/recommendations/route.ts`, `src/app/api/audit/route.ts`
- Modify: `src/lib/store.ts`

**Interfaces:**
- Consumes Task 1 domain functions and exposes JSON responses for dashboard, assets, graph, risk, simulation, decisions, and audit verification.

- [ ] Add deterministic seed serialization and API validation guards.
- [ ] Implement read/write repository operations with archive semantics and immutable history.
- [ ] Implement API mutations that write hash-linked audit events.
- [ ] Run typecheck and a route smoke test against seeded records.

### Task 3: Application Shell and Core Intelligence Pages

**Files:**
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/components/AppShell.tsx`, `src/components/ui.tsx`, `src/components/GraphCanvas.tsx`
- Create: `src/app/login/page.tsx`, `src/app/dashboard/page.tsx`, `src/app/assets/page.tsx`, `src/app/dependency-map/page.tsx`

**Interfaces:**
- Consumes Task 2 APIs and renders responsive Bahasa Indonesia UI with real records and native SVG graph interactions.

- [ ] Build responsive shell, navigation, risk badges, cards, tables, modal form, and explicit synthetic-data disclosure.
- [ ] Implement dashboard KPIs and asset CRUD/archive interactions using API responses.
- [ ] Implement dependency graph with selection, filters, connected-node highlighting, and legend.
- [ ] Run typecheck, lint-equivalent checks, and production build checkpoint.

### Task 4: Risk, Simulation, Decisions, and Audit UX

**Files:**
- Create: `src/app/risk-intelligence/page.tsx`, `src/app/impact-simulator/page.tsx`, `src/app/decision-center/page.tsx`, `src/app/audit-logs/page.tsx`, `src/app/reports/page.tsx`, `src/app/settings/page.tsx`
- Modify: `src/components/AppShell.tsx`, `src/components/ui.tsx`, `src/app/globals.css`

**Interfaces:**
- Consumes Task 2 API results and displays exact calculation breakdowns, scenario paths, priority formulas, audit verification, print-friendly report content, and methodology assumptions.

- [ ] Implement risk assessment controls with inputs, formula disclosure, classification, and history.
- [ ] Implement simulation form, before/after comparison, impacted services/assets, paths, assumptions, and mitigation recommendations.
- [ ] Implement decision status update with exact priority breakdown and audit feedback.
- [ ] Implement audit chain verification, report print/export controls, and methodology page.
- [ ] Run full unit suite and production build.

### Task 5: Documentation and Verification

**Files:**
- Create: `README.md`, `docs/PROJECT_OVERVIEW.md`, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`, `docs/RISK_METHODOLOGY.md`, `docs/DEPENDENCY_ALGORITHM.md`, `docs/SECURITY_MODEL.md`, `docs/THREAT_MODEL.md`, `docs/TEST_REPORT.md`, `docs/DEMO_SCRIPT.md`, `docs/COMPETITION_SUBMISSION.md`, `docs/ASSUMPTIONS_AND_LIMITATIONS.md`, `docs/ATTRIBUTIONS.md`

- [ ] Run `npm test -- --run`, `npm run typecheck`, `npm run lint`, and `npm run build`; record actual outputs.
- [ ] Fix critical failures with a failing regression test first, then rerun the full suite.
- [ ] Document exact startup, demo account behavior, formulas, synthetic-data limits, and incomplete scope honestly.
