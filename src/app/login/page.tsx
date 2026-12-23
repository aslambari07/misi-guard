'use client';

import { ShieldCheck, ArrowRight, LockKeyhole, Database } from 'lucide-react';
import { useState } from 'react';
import { AmbientBackground, MotionReveal } from '@/components/motion';

export default function LoginPage() {
  const [busy, setBusy] = useState(false);
  const enterDemo = async () => { setBusy(true); const response = await fetch('/api/auth/demo', { method: 'POST' }); if (!response.ok) { setBusy(false); return; } const requested = new URLSearchParams(window.location.search).get('next'); const destination = requested && requested.startsWith('/') && !requested.startsWith('//') ? requested : '/dashboard'; window.location.href = destination; };
  return <div className="login-page"><AmbientBackground className="login-ambient" /><div className="login-grid" /><MotionReveal className="login-card-motion"><div className="login-card"><div className="login-brand"><div className="brand-mark large"><ShieldCheck size={24} /></div><div><div className="brand-name">MISI-GUARD</div><div className="brand-subtitle">Mission-aware intelligence</div></div></div><div className="eyebrow">LOCAL LAB ACCESS</div><h1>Masuk ke command center.</h1><p className="login-copy">Ruang kerja sintetis untuk memahami asset, dependency, risk, dan keputusan mitigasi secara terukur.</p><div className="login-notice"><Database size={16} /><span>Data demo tersimpan lokal dan tidak terhubung ke sistem eksternal.</span></div><button className="button primary full" onClick={enterDemo} disabled={busy}>{busy ? 'Membuka environment…' : 'Masuk ke demo environment'}<ArrowRight size={16} /></button><div className="login-meta"><span><LockKeyhole size={14} /> Local session</span><span>Model v1.0</span></div></div></MotionReveal><div className="login-footer">MISI-GUARD · Kartika Cyber Hackathon 2026 · Synthetic research prototype</div></div>;
}
