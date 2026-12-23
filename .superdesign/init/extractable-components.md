# Extractable components

## AppShell

- Source: `src/components/AppShell.tsx`
- Category: layout
- Description: Protected command-center sidebar, topbar, and responsive drawer.
- Extractable props: none currently; active route comes from pathname.
- Hardcoded: navigation groups, synthetic environment label, operator identity.

## PageHeader

- Source: `src/components/ui.tsx`
- Category: basic
- Description: Eyebrow, heading, description, and optional right-side action.
- Extractable props: `eyebrow`, `title`, `description`, `action`.
- Hardcoded: CSS classes and typography.

## SectionCard

- Source: `src/components/ui.tsx`
- Category: basic
- Description: Reusable bordered content section.
- Extractable props: `title`, `eyebrow`, `action`, `className`, `children`.
- Hardcoded: card structure and CSS classes.

## RiskBadge

- Source: `src/components/ui.tsx`
- Category: basic
- Description: Semantic LOW/MODERATE/HIGH/CRITICAL badge.
- Extractable props: `level`, `score`.
- Hardcoded: risk dot and class mapping.

## InfoNotice

- Source: `src/components/ui.tsx`
- Category: basic
- Description: Informational, warning, or success disclosure strip.
- Extractable props: `tone`, `children`.
- Hardcoded: Lucide icon mapping and CSS classes.
