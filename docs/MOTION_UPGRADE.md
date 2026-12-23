# MISI-GUARD Motion Upgrade

Implemented 15 November 2026 as a visual/interaction layer over the existing
synthetic decision-support application. Business logic, persistence, route
protection, risk formulas, dependency traversal, simulation outputs, and audit
verification were not replaced.

## Motion architecture

- `src/components/motion.tsx` provides `MotionReveal`, `TiltSurface`,
  `DepthCard`, `AmbientBackground`, and `AnimatedMetric`.
- CSS motion tokens and reduced-motion fallbacks live in
  `src/app/globals.css`, `src/app/landing.css`, and `src/app/feature.css`.
- The landing hero uses the existing synthetic dependency illustration with
  selectable, keyboard-accessible nodes, animated active paths, focused-node
  state, and pointer parallax.
- Internal pages use shared shell depth, page entrance sequencing, animated
  counters, metric tilt, graph edge flow, focused graph-node keyboard behavior,
  recommendation/timeline hover states, risk distribution reveal, and audit
  integrity emphasis.
- The login page adds an ambient background and controlled reveal without
  changing the demo session implementation.

## Performance and scope

No new runtime dependency was installed. The implementation uses CSS,
Intersection Observer, requestAnimationFrame, native SVG, and existing React
components. No WebGL or Three.js bundle is loaded. First-load JS remained near
the existing baseline; the final production build reports 103 kB shared first
load JS and 118 kB for the public landing route.

## Accessibility

`prefers-reduced-motion` disables reveal transforms, tilt, ambient movement,
edge pulses, and unnecessary hover elevation. Interactive hero and graph nodes
support keyboard focus with Enter/Space activation and visible focus states.
Color remains paired with labels and text; motion is not required to read the
underlying data.

## Evidence

Fresh full-page captures for landing, login, and internal routes at all five
requested viewport families are stored under
`artifacts/3d-ui-upgrade/`. The Playwright suite also covers the reduced-motion
fallback, the interactive landing node, graph keyboard selection, the complete
demo flow, and runtime browser health.
