# MISI-GUARD 3D Motion & Interaction Design

## Intent

Upgrade the existing MISI-GUARD landing page and protected command-center
routes into one coherent premium cybersecurity intelligence experience. Motion
must clarify hierarchy, dependency propagation, risk severity, and auditability;
it must not alter domain calculations, persisted records, route protection, or
demo authentication.

## Goals

- Make the landing hero the strongest visual expression of mission-aware
  dependency intelligence using a lightweight, synthetic SVG constellation.
- Establish reusable reveal, tilt, depth, metric, pulse, and transition patterns
  that can be applied across public and authenticated routes.
- Give the dashboard, asset inventory, dependency map, risk intelligence,
  simulator, decisions, audit, reports, settings, and login pages consistent
  layered navy/emerald/cyan depth.
- Preserve mobile usability, keyboard navigation, reduced-motion behavior, and
  factual synthetic data.
- Produce fresh screenshot evidence under `artifacts/3d-ui-upgrade/`.

## Non-goals and anti-goals

- No backend rewrite, schema change, risk formula change, graph algorithm
  change, simulation result change, or API contract change.
- No live telemetry, real infrastructure scanning, autonomous remediation, or
  claims of military deployment.
- No global Three.js/WebGL dependency for ordinary pages; avoid heavy particles,
  continuous offscreen animation, rainbow gradients, and gaming-style HUD noise.
- No replacement of working controls with decorative mockups.

## Approaches considered

1. **Global Three.js scene** — immersive but adds a large dependency and GPU
   cost to every route; rejected because the existing product already has a
   native SVG graph and the demo must remain reliable on mobile.
2. **CSS/SVG motion system (selected)** — uses reusable client primitives,
   CSS perspective, SVG depth layers, requestAnimationFrame pointer parallax
   only while visible, and Intersection Observer reveals. It gives the hero and
   graph meaningful depth with no new runtime dependency and preserves SSR for
   existing pages.
3. **CSS-only page decoration** — lowest risk but cannot convincingly express
   selected-node depth or sequential propagation; retained only as the reduced-
   motion fallback.

## Design decisions

- Landing `/` remains a server-rendered data boundary and passes only factual
  snapshot summaries into the client visual layer.
- `MotionReveal`, `TiltSurface`, and `AmbientBackground` are shared primitives;
  components opt in with explicit props rather than receiving generic animation
  everywhere.
- The dependency constellation uses actual node names/counts where displayed,
  while its visual positions remain a clearly labelled synthetic presentation.
- Authenticated page effects are applied through shared shell/component CSS and
  small page-level wrappers, so existing data-fetching and mutations remain
  untouched.
- Reduced motion disables transforms, parallax, propagation timing, and
  continuous pulses while retaining state, labels, and controls.

## Success criteria

- All requested routes retain their existing interactions and data.
- Landing and authenticated routes have no horizontal overflow at 360, 390,
  768, 1440, and 1920 widths.
- `prefers-reduced-motion` removes non-essential movement.
- Typecheck, unit tests, E2E, build, and runtime audit checks pass.
- Screenshot evidence exists for landing, login, dashboard, assets, dependency
  map, risk intelligence, simulator, decision center, audit logs, and reports.
