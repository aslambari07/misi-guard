import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditEvent } from '@/lib/audit';
import { calculateDependencyReach, calculateRiskAssessment } from '@/lib/scoring';
import { getSnapshot, updateSnapshot } from '@/lib/store';
import { ASSET_TYPES, boundedText, jsonError, readJsonObject, scoreValue } from '@/lib/http';

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const current = getSnapshot();
  const asset = current.assets.find((item) => item.id === id);
  if (!asset) return jsonError('Asset tidak ditemukan.', 404);
  const body = await readJsonObject(request);
  if (!body) return jsonError('Payload JSON tidak valid.');
  const criticality = body.criticality === undefined ? asset.criticality : scoreValue(body.criticality);
  const exposure = body.exposure === undefined ? asset.exposure : scoreValue(body.exposure);
  const vulnerabilitySeverity = body.vulnerabilitySeverity === undefined ? asset.vulnerabilitySeverity : scoreValue(body.vulnerabilitySeverity);
  if (!criticality || !exposure || !vulnerabilitySeverity) return jsonError('Nilai scoring harus berada di antara 1–5.');
  if (body.type !== undefined && !ASSET_TYPES.includes(String(body.type) as typeof ASSET_TYPES[number])) return jsonError('Asset type tidak valid.');
  if (body.status !== undefined && !['Operational', 'Degraded', 'Archived'].includes(String(body.status))) return jsonError('Asset status tidak valid.');
  const now = new Date().toISOString();
  const updated = { ...asset, name: boundedText(body.name, asset.name), description: boundedText(body.description, asset.description), zone: boundedText(body.zone, asset.zone, 120), owner: boundedText(body.owner, asset.owner, 120), type: boundedText(body.type, asset.type), criticality, exposure, vulnerabilitySeverity, status: body.status === 'Archived' ? 'Archived' as const : body.status === 'Degraded' ? 'Degraded' as const : body.status === 'Operational' ? 'Operational' as const : asset.status, updatedAt: now };
  const scoringChanged = updated.criticality !== asset.criticality || updated.exposure !== asset.exposure || updated.vulnerabilitySeverity !== asset.vulnerabilitySeverity;
  const snapshot = updateSnapshot((base) => {
    const reach = calculateDependencyReach(id, base.assets.map((item) => item.id === id ? updated : item), base.services, base.dependencies);
    const assessment = scoringChanged ? calculateRiskAssessment(updated, reach.dependencyReach, now) : undefined;
    const audit = appendAuditEvent(base.auditEvents, { id: `evt-${randomUUID()}`, actor: 'demo-operator', action: updated.status === 'Archived' ? 'Asset archived' : 'Asset updated', entityType: 'Asset', entityId: id, timestamp: now, details: { scoringChanged, status: updated.status } });
    return { ...base, assets: base.assets.map((item) => item.id === id ? { ...updated, lastAssessmentAt: assessment?.createdAt ?? item.lastAssessmentAt } : item), assessments: assessment ? [...base.assessments, assessment] : base.assessments, auditEvents: [...base.auditEvents, audit] };
  });
  return NextResponse.json({ asset: snapshot.assets.find((item) => item.id === id), assessment: scoringChanged ? snapshot.assessments.at(-1) : undefined });
}
