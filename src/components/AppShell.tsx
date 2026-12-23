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
    <div className="app-shell app-shell-motion">
      <div className={`sidebar-backdrop ${open ? 'visible' : ''}`} onClick={() => setOpen(false)} />
      <aside className={`sidebar sidebar-motion ${open ? 'open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark"><ShieldCheck size={18} strokeWidth={2.5} /></div>
          <div><div className="brand-name">MISI-GUARD</div><div className="brand-subtitle">Mission-aware intelligence</div></div>
          <button className="icon-button sidebar-close" onClick={() => setOpen(false)} aria-label="Tutup menu"><X size={18} /></button>
        </div>
        <div className="environment-badge"><span className="status-dot green" /> Simulation environment <span className="mono">v1.0</span></div>
        <nav className="side-nav">
          {groups.map((group) => <div className="nav-group" key={group.label}>
            <div className="nav-label">{group.label}</div>
            {group.items.map((item) => { const Icon = item.icon; const active = pathname === item.href || pathname.startsWith(`${item.href}/`); return <Link href={item.href} className={`nav-item ${active ? 'active' : ''}`} key={item.href} onClick={() => setOpen(false)}><Icon size={17} /><span>{item.label}</span>{active && <span className="nav-active-mark" />}</Link>; })}
          </div>)}
        </nav>
        <div className="sidebar-footer">
          <Link href="/settings" className={`nav-item ${pathname === '/settings' ? 'active' : ''}`}><Settings2 size={17} /><span>Methodology & Settings</span></Link>
          <div className="operator-card"><div className="avatar">DO</div><div><div className="operator-name">Demo Operator</div><div className="operator-role">Read / write lab scope</div></div><PanelLeftClose size={15} className="muted-icon" /></div>
        </div>
      </aside>
      <div className="main-frame">
        <header className="topbar topbar-motion"><button className="icon-button menu-button" onClick={() => setOpen(true)} aria-label="Buka menu"><Menu size={20} /></button><div className="breadcrumb"><span className="eyebrow">UNIT OPERASI DIGITAL</span><span className="breadcrumb-divider">/</span><span>Simulation Environment</span></div><div className="topbar-actions"><span className="secure-pill"><span className="status-dot green" /> Local data</span><span className="topbar-date">15 Nov 2026 · 15:58 WIB</span></div></header>
        <main className="main-content page-transition-scope">{children}</main>
      </div>
    </div>
  );
}
