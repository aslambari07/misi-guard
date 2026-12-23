import type { Metadata } from 'next';
import './globals.css';
import { AppShell } from '@/components/AppShell';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteUrl = configuredSiteUrl ? (() => {
  try {
    return new URL(configuredSiteUrl);
  } catch {
    return undefined;
  }
})() : undefined;

export const metadata: Metadata = {
  title: 'MISI-GUARD · Mission-aware cyber risk intelligence',
  description: 'Explainable cyber risk intelligence and mission continuity decision support.',
  ...(siteUrl ? { metadataBase: siteUrl } : {}),
  ...(siteUrl ? { alternates: { canonical: '/' } } : {}),
  openGraph: {
    title: 'MISI-GUARD · Mission-aware cyber risk intelligence',
    description: 'Protect what matters. Prioritize what keeps the mission running.',
    type: 'website',
    siteName: 'MISI-GUARD',
    ...(siteUrl ? { url: siteUrl.toString() } : {}),
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MISI-GUARD · Mission-aware cyber risk intelligence',
    description: 'Explainable cyber risk intelligence and mission continuity decision support.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body><AppShell>{children}</AppShell></body></html>; }
