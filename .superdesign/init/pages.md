# Page dependency trees

## `/` — public landing target

- `src/app/page.tsx`
  - `src/components/LandingPage.tsx` (new)
  - `src/app/landing.css` (new)
  - `src/lib/store.ts`
  - `src/lib/types.ts`

## `/dashboard`

- `src/app/dashboard/page.tsx`
  - `src/components/ui.tsx`
  - `src/lib/types.ts`

## `/dependency-map`

- `src/app/dependency-map/page.tsx`
  - `src/components/ui.tsx`
  - `src/components/GraphCanvas.tsx`
  - `src/lib/types.ts`

## `/risk-intelligence`

- `src/app/risk-intelligence/page.tsx`
  - `src/components/ui.tsx`
  - `src/lib/types.ts`

## `/impact-simulator`

- `src/app/impact-simulator/page.tsx`
  - `src/components/ui.tsx`
  - `src/lib/types.ts`

## `/decision-center`

- `src/app/decision-center/page.tsx`
  - `src/components/ui.tsx`
  - `src/lib/types.ts`

## Shared

- `src/app/layout.tsx`
  - `src/components/AppShell.tsx`
  - `src/app/globals.css`
  - `src/app/feature.css`
