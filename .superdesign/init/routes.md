# Route map

- `/` — current home redirect; target for the new public landing page.
- `/login` — local synthetic demo session entry.
- `/dashboard` — protected executive command center.
- `/assets` — protected asset inventory.
- `/assets/[id]` — protected asset detail and assessment history.
- `/dependency-map` — protected SVG dependency graph.
- `/risk-intelligence` — protected explainable scoring interface.
- `/impact-simulator` — protected deterministic BFS simulation.
- `/decision-center` — protected recommendation queue.
- `/incidents` — protected placeholder for incident center.
- `/reports` — protected print-friendly HTML and CSV report.
- `/audit-logs` — protected SHA-256 audit-chain verification.
- `/settings` — protected methodology and limitation disclosure.

## Shared route behavior

- `src/middleware.ts` protects application routes and API routes, excluding `/`,
  `/login`, and `/api/auth/demo`.
- `src/components/AppShell.tsx` wraps protected pages only. Public `/` should
  render without the sidebar.
- `src/app/globals.css` and `src/app/feature.css` provide the existing dark
  command-center tokens and component styles.
