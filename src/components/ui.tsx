import { AlertTriangle, ArrowUpRight, CheckCircle2, ChevronRight, CircleHelp, Info, Minus, ShieldAlert, Sparkles } from 'lucide-react';
import { AnimatedMetric, TiltSurface } from '@/components/motion';
import type { RiskLevel } from '@/lib/types';

export function PageHeader({ eyebrow, title, description, action }: { eyebrow: string; title: string; description: string; action?: React.ReactNode }) {
  return <div className="page-header page-enter-surface"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{description}</p></div>{action && <div className="page-header-action">{action}</div>}</div>;
}

export function SectionCard({ title, eyebrow, action, children, className = '' }: { title: string; eyebrow?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={`section-card motion-surface ${className}`}><div className="section-head"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h2>{title}</h2></div>{action}</div>{children}</section>;
}

export function MetricCard({ label, value, detail, icon: Icon, tone = 'green' }: { label: string; value: string | number; detail: string; icon: React.ElementType; tone?: 'green' | 'teal' | 'orange' | 'red' }) {
  return <TiltSurface className="metric-card motion-surface" intensity={2.5}><div className={`metric-icon ${tone}`}><Icon size={18} /></div><div className="metric-label">{label}</div><div className="metric-value">{typeof value === 'number' ? <AnimatedMetric value={value} /> : value}</div><div className="metric-detail">{detail}</div></TiltSurface>;
}

export function RiskBadge({ level, score }: { level: RiskLevel; score?: number }) { return <span className={`risk-badge ${level.toLowerCase()}`}><span className="risk-dot" />{level}{score !== undefined && <span className="badge-score">{score}</span>}</span>; }

export function StatusBadge({ status }: { status: string }) { return <span className={`status-badge ${status.toLowerCase().replaceAll(' ', '-')}`}>{status}</span>; }

export function EmptyState({ title, description, icon: Icon = CircleHelp }: { title: string; description: string; icon?: React.ElementType }) { return <div className="empty-state"><Icon size={28} /><div><h3>{title}</h3><p>{description}</p></div></div>; }

export function FormulaRow({ label, value, detail, accent = false }: { label: string; value: string | number; detail?: string; accent?: boolean }) { return <div className="formula-row"><span>{label}</span><strong className={accent ? 'accent-text' : ''}>{value}</strong>{detail && <small>{detail}</small>}</div>; }

export function RiskDistribution({ distribution }: { distribution: Array<{ level: string; count: number }> }) { const total = Math.max(1, distribution.reduce((sum, item) => sum + item.count, 0)); return <div className="distribution"><div className="distribution-bar">{distribution.map((item, index) => <div key={item.level} className={`distribution-segment ${item.level.toLowerCase()}`} style={{ width: `${(item.count / total) * 100}%`, animationDelay: `${index * 80}ms` }} />)}</div><div className="distribution-legend">{distribution.map((item) => <div className="legend-item" key={item.level}><span className={`legend-swatch ${item.level.toLowerCase()}`} /><span>{item.level}</span><strong>{item.count}</strong></div>)}</div></div>; }

export function RecommendationRow({ title, asset, riskLevel, score, onOpen }: { title: string; asset: string; riskLevel: RiskLevel; score: number; onOpen?: () => void }) { return <div className="recommendation-row"><div className="rec-leading"><ShieldAlert size={16} /><div><strong>{title}</strong><span>{asset}</span></div></div><RiskBadge level={riskLevel} score={score} />{onOpen ? <button className="text-button" onClick={onOpen}>Review <ChevronRight size={14} /></button> : <ArrowUpRight size={15} className="muted-icon" />}</div>; }

export function InfoNotice({ children, tone = 'neutral' }: { children: React.ReactNode; tone?: 'neutral' | 'warning' | 'success' }) { const Icon = tone === 'warning' ? AlertTriangle : tone === 'success' ? CheckCircle2 : Info; return <div className={`info-notice ${tone}`}><Icon size={16} /> <span>{children}</span></div>; }

export function formatDate(value?: string) { if (!value) return '—'; return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(value)); }

export function riskLevelForScore(score: number): RiskLevel { if (score <= 24) return 'LOW'; if (score <= 44) return 'MODERATE'; if (score <= 69) return 'HIGH'; return 'CRITICAL'; }

export function Trend({ value }: { value: 'up' | 'down' | 'flat' }) { const Icon = value === 'up' ? ArrowUpRight : value === 'down' ? ArrowUpRight : Minus; return <Icon size={15} className={value === 'up' ? 'trend-up' : value === 'down' ? 'trend-down' : 'muted-icon'} />; }

export function LoadingState() { return <div className="loading-state"><Sparkles size={18} /> Memuat data sintetis…</div>; }
