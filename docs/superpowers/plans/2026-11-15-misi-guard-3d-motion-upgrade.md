# MISI-GUARD 3D Motion & Interaction Upgrade Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a restrained, reusable 3D-like motion system to the public landing page and existing MISI-GUARD application without changing business logic or route behavior.

**Architecture:** Keep the current Next.js App Router and typed JSON data flow. Add a small client-side motion primitive layer and a namespaced visual system using CSS transforms, Intersection Observer, and inline SVG. Apply shared shell/page treatments through existing class names and wrappers, while keeping route-specific calculations and mutations unchanged.

**Tech Stack:** Next.js 15, React 19, TypeScript, CSS, native SVG, Lucide, Playwright, Vitest. No new runtime dependency.

**Spec:** `docs/superpowers/specs/2026-11-15-misi-guard-3d-motion-design.md`

## Global Constraints

- Preserve existing application functionality, risk methodology, graph traversal, simulation results, audit verification, API contracts, persistence, authentication, and route protection.
- Use synthetic data only; do not imply live military or government infrastructure.
- Respect `prefers-reduced-motion`, keyboard access, readable contrast, touch usability, and no horizontal overflow.
- Do not introduce Three.js or a heavy animation library unless the native approach demonstrably fails.
- Use fresh visual regression evidence in `artifacts/3d-ui-upgrade/`.

## Review Focus

- Reduced motion: motion is removed while values, graph state, and controls remain available; test with Playwright media emulation.
- Mobile touch: no pointer hover is required to discover content; test at 360×800 and 390×844.
- Visibility lifecycle: offscreen/reduced components do not keep continuous animation loops; test Intersection Observer cleanup behavior in the motion primitive.
- Data fidelity: landing panels and internal states render existing values; preserve the existing E2E demo flow and unit suite.
- Graph accessibility: SVG nodes remain selectable with keyboard and retain direction/labels; test the existing dependency-map flow after visual changes.

## Task 1: Motion primitives and global visual tokens

**Files:**
- Create: `src/components/motion.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/feature.css`
- Modify: `src/app/landing.css`
- Test: `tests/e2e/motion.spec.ts`

**Interfaces:**
- Produces `MotionReveal`, `TiltSurface`, `DepthCard`, `AmbientBackground`, and `AnimatedMetric` with reduced-motion-safe behavior.
- Existing pages consume these only through opt-in wrappers; no domain data API changes.

- [ ] Add failing E2E assertions for a public motion marker, reduced-motion class/state, and no horizontal overflow at mobile sizes.
- [ ] Run the focused test and confirm it fails because the motion markers do not exist.
- [ ] Implement primitives with Intersection Observer, CSS variables for pointer position, and no persistent animation when hidden or reduced-motion is active.
- [ ] Add shared depth, border-light, focus, reveal, and reduced-motion tokens without changing existing semantic colors.
- [ ] Run focused E2E and typecheck; expected PASS.

## Task 2: Landing hero and section motion

**Files:**
- Modify: `src/components/LandingPage.tsx`
- Modify: `src/app/page.tsx` only if an existing factual summary needs a typed display field
- Modify: `src/app/landing.css`
- Test: `tests/e2e/landing.spec.ts`

**Interfaces:**
- Consumes the existing `LandingData` snapshot summary.
- Produces an accessible synthetic dependency constellation with selected-node,
  hover, parallax, pulsing edges, and readable mobile fallback.

- [ ] Add landing assertions for synthetic constellation, section reveal markers, mobile menu, CTA routing, metadata, and reduced-motion rendering.
- [ ] Run landing tests to establish the failing visual marker assertions.
- [ ] Implement hero depth layers, animated SVG edges/nodes, pointer-limited parallax, and interaction disclosure without fabricating data.
- [ ] Add purposeful reveal/tilt treatment to principles, capability panels, methodology, impact, decision, architecture, audit, responsible-use, and CTA sections.
- [ ] Capture landing desktop/mobile screenshots under `artifacts/3d-ui-upgrade/`.
- [ ] Run landing E2E and inspect screenshots; expected PASS with no overflow.

## Task 3: Login and authenticated shell

**Files:**
- Modify: `src/components/AppShell.tsx`
- Modify: `src/app/login/page.tsx`
- Modify: `src/app/globals.css`
- Modify: `src/app/feature.css`

**Interfaces:**
- Keeps existing session endpoint, cookie behavior, navigation groups, and
  protected-route middleware unchanged.

- [ ] Add shell/login motion classes and preserve all accessible labels/actions.
- [ ] Implement layered sidebar/topbar depth, active-state transition, page entrance, and login ambient security treatment.
- [ ] Keep mobile drawer behavior and demo login unchanged.
- [ ] Run the existing demo E2E login and protected-route checks.

## Task 4: Internal intelligence surfaces

**Files:**
- Modify: `src/components/ui.tsx`
- Modify: `src/components/GraphCanvas.tsx`
- Modify: `src/app/dashboard/page.tsx`
- Modify: `src/app/assets/page.tsx`
- Modify: `src/app/assets/[id]/page.tsx`
- Modify: `src/app/dependency-map/page.tsx`
- Modify: `src/app/risk-intelligence/page.tsx`
- Modify: `src/app/impact-simulator/page.tsx`
- Modify: `src/app/decision-center/page.tsx`
- Modify: `src/app/audit-logs/page.tsx`
- Modify: `src/app/reports/page.tsx`
- Modify: `src/app/settings/page.tsx`
- Modify: `src/app/feature.css`

**Interfaces:**
- Consume current page data and handlers only; no API or domain-engine edits.
- Graph node IDs, dependency relationships, risk values, simulation counts, and audit verification remain sourced from existing props/state.

- [ ] Add non-invasive motion hooks/classes to dashboard metrics, asset rows,
  graph nodes/edges, risk output, simulator output, decision rows, audit events,
  report preview, and settings sections.
- [ ] Implement dependency graph depth, directional edge pulse, selected-node
  highlighting, keyboard activation, and reduced-motion fallback.
- [ ] Implement sequential simulator visual state only from existing simulation
  result arrays; do not change the simulation algorithm or saved record.
- [ ] Implement metric count/reveal and priority/status transitions with stable
  DOM layout.
- [ ] Run existing unit and demo E2E tests.

## Task 5: Evidence, responsive QA, and documentation

**Files:**
- Modify: `tests/e2e/demo.spec.ts`
- Modify: `tests/e2e/landing.spec.ts`
- Create: `artifacts/3d-ui-upgrade/` screenshot outputs
- Modify: `docs/FINAL_QA_REPORT.md`
- Modify: `docs/TEST_REPORT.md`
- Modify: `docs/DEMO_SCRIPT.md`

- [ ] Extend screenshot coverage to all requested routes and viewports where it remains stable.
- [ ] Verify no horizontal overflow, no failed application requests, no console errors, route protection, CSV export, print trigger, and audit verification.
- [ ] Run `npm run typecheck`, `npm run lint`, `npm test -- --run`, `npm run test:e2e`, `npm run build`, and `npm audit --omit=dev` sequentially.
- [ ] Inspect representative desktop/mobile screenshots and record remaining limitations honestly.

## Execution ruling

The user explicitly requested implementation in the current repository and
specified the landing-first order. The plan will be executed natively in this
session rather than paused for a separate design approval; the CSS/SVG approach
is the selected direction and is recorded above.
