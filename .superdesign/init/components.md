# Shared UI components

## `src/components/ui.tsx`

Shared page headers, cards, metrics, risk badges, notices, distributions,
recommendations, and loading states used by the protected application.

```tsx
import { AlertTriangle, ArrowUpRight, CheckCircle2, ChevronRight, CircleHelp, Info, Minus, ShieldAlert, Sparkles } from 'lucide-react';
import type { RiskLevel } from '@/lib/types';

export function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-header"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="page-header-action">{action}</div>}</div>;
}

export function SectionCard({ title, eyebrow, action, children, className = '' }: { title: string; eyebrow?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={`section-card ${className}`}><div className="section-head"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2></div>{action}</div>{children}</section>;
}

export function MetricCard({ label, value, detail, icon: Icon, tone = 'green' }: { label: string; value: string | number; detail: string; icon: React.ElementType; tone?: 'green' | 'teal' | 'orange' | 'red' }) {
  return <div className="metric-card"><div className={`metric-icon ${tone}`}><Icon size={18} /></div><div className="metric-label">{label}</div><div className="metric-value">{value}</div><div className="metric-detail">{detail}</div></div>;
}

export function RiskBadge({ level, score }: { level: RiskLevel; score?: number }) { return <span className={`risk-badge ${level.toLowerCase()}`}><span className="risk-dot" />{level}{score !== undefined && <span className="badge-score">{score}</span>}</span>; }

export function StatusBadge({ status }: { status: string }) { return <span className={`status-badge ${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>; }

export function EmptyState({ title, description, icon: Icon = CircleHelp }: { title: string; description: string; icon?: React.ElementType }) { return <div className="empty-state"><Icon size={28} /><div><h3>{title}</h3><p>{description}</p></div></div>; }

export function FormulaRow({ label, value, detail, accent = false }: { label: string; value: string | number; detail?: string; accent?: boolean }) { return <div className="formula-row"><span>{label}</span><strong className={accent ? 'accent-text' : ''}>{value}</strong>{detail && <small>{detail}</small>}</div>; }

export function RiskDistribution({ distribution }: { distribution: Array<{ level: string; count: number }> }) { const total = Math.max(1, distribution.reduce((sum, item) => sum + item.count, 0)); return <div className="distribution"><div className="distribution-bar">{distribution.map((item) => <div key={item.level} className={`distribution-segment ${item.level.toLowerCase()}`} style={{ width: `${(item.count / total) * 100}%` }} />)}</div><div className="distribution-legend">{distribution.map((item) => <div className="legend-item" key={item.level}><span className={`legend-swatch ${item.level.toLowerCase()}`} /><span>{item.level}</span><strong>{item.count}</strong></div>)}</div></div>; }

export function RecommendationRow({ title, asset, riskLevel, score, onOpen }: { title: string; asset: string; riskLevel: RiskLevel; score: number; onOpen?: () => void }) { return <div className="recommendation-row"><div className="rec-leading"><ShieldAlert size={16} /><div><strong>{title}</strong><span>{asset}</span></div></div><RiskBadge level={riskLevel} score={score} />{onOpen ? <button className="text-button" onClick={onOpen}>Review <ChevronRight size={14} /></button> : <ArrowUpRight size={15} className="muted-icon" />}</div>; }

export function InfoNotice({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'warning' | 'success' }) { const Icon = tone === 'warning' ? AlertTriangle : tone === 'success' ? CheckCircle2 : Info; return <div className={`info-notice ${tone}`}><Icon size={16} /> <span>{children}</span></div>; }

export function formatDate(value?: string) { if (!value) return '—'; return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(value)); }

export function riskLevelForScore(score: number): RiskLevel { if (score <= 24) return 'LOW'; if (score <= 44) return 'MODERATE'; if (score <= 69) return 'HIGH'; return 'CRITICAL'; }

export function Trend({ value }: { value: 'up' | 'down' | 'flat' }) { const Icon = value === 'up' ? ArrowUpRight : value === 'down' ? ArrowUpRight : Minus; return <Icon size={15} className={value === 'up' ? 'trend-up' : value === 'down' ? 'trend-down' : 'muted-icon'} />; }

export function LoadingState() { return <div className="loading-state"><Sparkles size={18} /> Memuat data sintetis…</div>; }
```

## `src/components/AppShell.tsx`

Protected application shell with a fixed sidebar, responsive drawer, and topbar.
The public landing page will intentionally bypass this shell at `/`.

```tsx
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Activity, Archive, BarChart3, Bell, BrainCircuit, ClipboardCheck, FileText, GitBranch, LayoutDashboard, Menu, Network, PanelLeftClose, Settings2, ShieldCheck, Target, X } from 'lucide-react';

const groups = [
  { label: 'Overview', items: [{ href: '/dashboard', label: 'Command Center', icon: LayoutDashboard }, { href: '/assets', label: 'Asset Intelligence', icon: Archive }, { href: '/dependency-map', label: 'Dependency Map', icon: Network }] },
  { label: 'Intelligence', items: [{ href: '/risk-intelligence', label: 'Risk Intelligence', icon: BrainCircuit }, { href: '/impact-simulator', label: 'Impact Simulator', icon: Activity }, { href: '/decision-center', label: 'Decision Center', icon: Target }] },
  { label: 'Operations', items: [{ href: '/incidents', label: 'Incident Center', icon: Bell }, { href: '/reports', label: 'Reports & Analytics', icon: BarChart3 }, { href: '/audit-logs', label: 'Audit Logs', icon: ClipboardCheck }] },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  if (pathname === '/login' || pathname === '/') return <>{children}</>;
  return (
    <div className="app-shell">
      <div className={`sidebar-backdrop ${open ? 'visible' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand-lockup"><div className="brand-mark"><ShieldCheck size={18} strokeWidth={2.5} /></div><div><div className="brand-name">MISI-GUARD</div><div className="brand-subtitle">Mission-aware intelligence</div></div><button className="icon-button sidebar-close" onClick={() => setOpen(false)} aria-label="Tutup menu"><X size={18} /></button></div>
        <div className="environment-badge"><span className="status-dot green" /> Simulation environment <span className="mono">v1.0</span></div>
        <nav className="side-nav">{groups.map((group) => <div className="nav-group" key={group.label}><div className="nav-label">{group.label}</div>{group.items.map((item) => { const Icon = item.icon; const active = pathname === item.href || pathname.startsWith(`${item.href}/`); return <Link href={item.href} className={`nav-item ${active ? 'active' : ''}`} key={item.href} onClick={() => setOpen(false)}><Icon size={17} /><span>{item.label}</span>{active && <span className="nav-active-mark" />}</Link>; })}</div>)}</nav>
        <div className="sidebar-footer"><Link href="/settings" className={`nav-item ${pathname === '/settings' ? 'active' : ''}`}><Settings2 size={17} /><span>Methodology & Settings</span></Link><div className="operator-card"><div className="avatar">DO</div><div><div className="operator-name">Demo Operator</div><div className="operator-role">Read / write lab scope</div></div><PanelLeftClose size={15} className="muted-icon" /></div></div>
      </aside>
      <div className="main-frame"><header className="topbar"><button className="icon-button menu-button" onClick={() => setOpen(true)} aria-label="Buka menu"><Menu size={20} /></button><div className="breadcrumb"><span className="eyebrow">UNIT OPERASI DIGITAL</span><span className="breadcrumb-divider">/</span><span>Simulation Environment</span></div><div className="topbar-actions"><span className="secure-pill"><span className="status-dot green" /> Local data</span><span className="topbar-date">15 Nov 2026 · 15:58 WIB</span></div></header><main className="main-content">{children}</main></div>
    </div>
  );
}
```
