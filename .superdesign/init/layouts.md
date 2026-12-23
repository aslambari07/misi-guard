# Layout context

## Root layout — `src/app/layout.tsx`

Loads global styling and wraps all routes with `AppShell`.

```tsx
import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = { title: 'MISI-GUARD · Mission-aware cyber risk intelligence', description: 'Synthetic cyber risk decision-support environment.' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body><AppShell>{children}</AppShell></body></html>; }
```

## Application shell — `src/components/AppShell.tsx`

The protected command-center shell uses a fixed left sidebar, sticky topbar, and
responsive drawer. The root landing page and login route bypass it.

See the complete source in `components.md`.
