import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditEvent } from '@/lib/audit';
import { graphNodes, traverseImpact } from '@/lib/graph';
import { getSnapshot, updateSnapshot } from '@/lib/store';
import { boundedText, durationValue, jsonError, readJsonObject, scoreValue, textValue } from '@/lib/http';
import type { Scenario } from '@/lib/types';

const scenarioTypes = ['Asset Unavailability', 'Suspected Compromise', 'Service Disruption', 'Infrastructure Failure'] as const;

export async function GET() {
  const snapshot = getSnapshot();
  return NextResponse.json({ simulations: snapshot.simulationRuns, scenarios: snapshot.scenarios, assets: snapshot.assets, services: snapshot.services });
}

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return jsonError('Payload JSON tidak valid.');
  const snapshot = getSnapshot();
  const targetAssetId = textValue(body.targetAssetId);
  const target = snapshot.assets.find((asset) => asset.id === targetAssetId && asset.status !== 'Archived');
  const type = textValue(body.type) as Scenario['type'];
  const severity = scoreValue(body.severity);
  const durationHours = durationValue(body.durationHours);
  if (!target || !scenarioTypes.includes(type) || !severity || durationHours === null) return jsonError('Target asset, scenario type, severity, dan durasi wajib valid.');
  const now = new Date().toISOString();
  const scenario: Scenario = { id: `scenario-${randomUUID()}`, name: boundedText(body.name, `Simulation — ${target.name}`, 160), targetAssetId, type, severity, description: boundedText(body.description, 'Skenario hipotetis untuk analisis dampak.'), durationHours, createdAt: now };
  const traversal = traverseImpact(targetAssetId, graphNodes(snapshot.assets, snapshot.services), snapshot.dependencies);
  const nodes = graphNodes(snapshot.assets, snapshot.services);
  const impacted = traversal.impactedNodeIds.map((id) => nodes.find((node) => node.id === id)).filter(Boolean);
  const simulation = { id: `sim-${randomUUID()}`, scenarioId: scenario.id, targetAssetId, impactedNodeIds: traversal.impactedNodeIds, impactedAssetIds: traversal.impactedAssetIds, impactedServiceIds: traversal.impactedServiceIds, dependencyPaths: traversal.paths, aggregateCriticality: impacted.reduce((total, node) => total + (node?.criticality ?? 0), 0), criticalNodeIds: impacted.filter((node) => (node?.criticality ?? 0) >= 4).map((node) => node!.id), assumptions: ['Skenario hipotetis pada environment sintetis.', 'Tidak ada perubahan status produksi.', `Durasi asumsi: ${scenario.durationHours ?? 4} jam.`], recommendedActions: ['Validasi jalur dependency dan owner terkait.', 'Aktifkan service recovery yang terdokumentasi.', 'Review monitoring dan backup node prioritas.'], createdAt: now };
  const saved = updateSnapshot((current) => {
    const audit = appendAuditEvent(current.auditEvents, { id: `evt-${randomUUID()}`, actor: 'demo-operator', action: 'Simulation executed', entityType: 'SimulationRun', entityId: simulation.id, timestamp: now, details: { scenarioId: scenario.id, targetAssetId } });
    return { ...current, scenarios: [...current.scenarios, scenario], simulationRuns: [...current.simulationRuns, simulation], auditEvents: [...current.auditEvents, audit] };
  });
  return NextResponse.json({ scenario: saved.scenarios.at(-1), simulation: saved.simulationRuns.at(-1) }, { status: 201 });
}
