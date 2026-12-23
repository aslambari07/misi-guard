'use client';

import { useMemo, type KeyboardEvent } from 'react';
import type { Dependency, GraphNode } from '@/lib/types';

const positions: Record<string, { x: number; y: number }> = {
  'ast-gateway': { x: 90, y: 250 }, 'ast-firewall': { x: 240, y: 250 }, 'ast-identity': { x: 390, y: 115 }, 'ast-dns': { x: 390, y: 385 }, 'ast-db-core': { x: 390, y: 250 }, 'ast-backup': { x: 90, y: 105 }, 'ast-storage': { x: 90, y: 395 }, 'ast-app-core': { x: 580, y: 90 }, 'ast-api': { x: 580, y: 230 }, 'ast-docs': { x: 580, y: 370 }, 'ast-vpn': { x: 240, y: 100 }, 'ast-remote': { x: 740, y: 90 }, 'ast-hr': { x: 240, y: 405 }, 'ast-file': { x: 390, y: 500 }, 'ast-monitor': { x: 740, y: 390 }, 'ast-siem': { x: 740, y: 500 }, 'ast-mail': { x: 580, y: 500 }, 'svc-command': { x: 900, y: 140 }, 'svc-personnel': { x: 900, y: 250 }, 'svc-logistics': { x: 900, y: 360 }, 'svc-monitoring': { x: 900, y: 470 }, 'svc-collaboration': { x: 740, y: 250 },
};

export function GraphCanvas({ nodes, dependencies, selectedId, onSelect }: { nodes: GraphNode[]; dependencies: Dependency[]; selectedId?: string; onSelect: (id: string) => void }) {
  const visibleNodes = useMemo(() => nodes.filter((node) => positions[node.id]), [nodes]);
  const connected = useMemo(() => { const ids = new Set<string>(); if (!selectedId) return ids; ids.add(selectedId); dependencies.forEach((dependency) => { if (dependency.sourceId === selectedId || dependency.targetId === selectedId) { ids.add(dependency.sourceId); ids.add(dependency.targetId); } }); return ids; }, [dependencies, selectedId]);
  const byId = new Map(visibleNodes.map((node) => [node.id, node]));
  return <div className="graph-wrap"><svg className="graph-svg" viewBox="0 0 1040 560" role="img" aria-label="Mission dependency graph">
    <defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="7" refY="3.5" orient="auto"><path d="M0,0 L7,3.5 L0,7 z" fill="#64748B" /></marker></defs>
    {dependencies.map((dependency) => { const from = positions[dependency.sourceId]; const to = positions[dependency.targetId]; if (!from || !to || !byId.has(dependency.sourceId) || !byId.has(dependency.targetId)) return null; const active = !selectedId || (connected.has(dependency.sourceId) && connected.has(dependency.targetId)); return <g key={dependency.id} className={`graph-edge ${active ? 'active' : 'dim'}`}><line x1={from.x + 54} y1={from.y + 24} x2={to.x - 8} y2={to.y + 24} markerEnd="url(#arrow)" /><title>{dependency.type} · criticality {dependency.criticality}/5</title></g>; })}
    {visibleNodes.map((node) => { const active = !selectedId || connected.has(node.id); const select = () => onSelect(node.id); const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); select(); } }; return <g key={node.id} transform={`translate(${positions[node.id].x},${positions[node.id].y})`} className={`graph-node ${node.nodeType} ${active ? 'active' : 'dim'} ${selectedId === node.id ? 'selected' : ''}`} onClick={select} onKeyDown={handleKeyDown} tabIndex={0} role="button" aria-label={`Select ${node.name}`} data-graph-node={node.id}><rect width="112" height="50" rx="7" /><circle cx="15" cy="17" r="5" /><text x="28" y="20" className="node-type">{node.nodeType === 'asset' ? 'ASSET' : 'SERVICE'}</text><text x="12" y="38" className="node-name">{node.name.length > 16 ? `${node.name.slice(0, 15)}…` : node.name}</text></g>; })}
  </svg></div>;
}
