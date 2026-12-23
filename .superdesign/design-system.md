# MISI-GUARD Public Landing Design System

## Product context

MISI-GUARD is a mission-aware cyber risk intelligence and decision-support
prototype. The public landing page introduces the product to hackathon judges,
cybersecurity professionals, infrastructure teams, and institutional audiences.
It must route visitors to the real local demo at `/login` without exposing
protected APIs or pretending to be live military infrastructure.

## Visual direction

Premium dark cybersecurity intelligence platform. Use editorial whitespace,
strong oversized sans-serif headings, precise 1px rules, subtle grid texture,
teal/green intelligence accents, and restrained red/orange risk semantics.
Avoid neon cyberpunk, glassmorphism, stock imagery, fake logos, fake metrics,
fake certifications, testimonials, and excessive rounded cards.

## Tokens

- Background `#080D18`; surface `#0D1524`; elevated `#121E30`; border `#243247`
- Primary `#F8FAFC`; secondary `#A5B4C7`; muted `#718198`
- Green `#16A34A` / bright `#22C55E`; teal `#0D9488`
- Critical `#EF4444`; high `#F97316`; moderate `#EAB308`; low `#22C55E`
- Font: Inter, ui-sans-serif, system-ui, sans-serif
- Use 0.25–0.75rem radii for controls and 1rem maximum for major panels
- Use CSS transitions only; honor `prefers-reduced-motion`

## Landing composition

1. Sticky public navigation with brand lockup, anchor links, Sign In, and Explore
   Demo.
2. Hero: left editorial message and three factual value propositions; right
   mission dependency intelligence map rendered as native SVG.
3. Principle strip and editorial problem statement.
4. Solution workflow `ASSETS → DEPENDENCIES → RISK → SIMULATION → DECISIONS`.
5. Five capability sections using accurate product concepts.
6. How-it-works timeline and exact MISI-RISK-1.0 methodology.
7. Actual synthetic Identity Service Disruption result.
8. Decision Center, architecture, auditability, responsible-use disclosure.
9. Final CTA to `/login` and concise footer.

## Implementation constraints

- Root `/` is public and must not be wrapped in the protected AppShell.
- `/login` and `/dashboard` behavior must remain intact.
- Use server-derived synthetic snapshot summary for actual counts/scenario values.
- Use no external image or network intelligence source.
- New CSS must be namespace-prefixed with `.landing-`.
- All navigation links must be functional and keyboard accessible.
- Responsive targets: 360, 390, 768, 1440, and 1920 widths.
