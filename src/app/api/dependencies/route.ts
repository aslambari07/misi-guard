import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditEvent } from '@/lib/audit';
import { boundedText, jsonError, readJsonObject, scoreValue, textValue } from '@/lib/http';
import { getSnapshot, updateSnapshot } from '@/lib/store';

export async function GET() {
  const snapshot = getSnapshot();
  return NextResponse.json({ dependencies: snapshot.dependencies, assets: snapshot.assets, services: snapshot.services });
}

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return jsonError('Payload JSON tidak valid.');
  const sourceId = textValue(body.sourceId);
  const targetId = textValue(body.targetId);
  const type = textValue(body.type) as 'Operational' | 'Authentication' | 'Data' | 'Network' | 'Infrastructure';
  const criticality = scoreValue(body.criticality);
  const snapshot = getSnapshot();
  const validNode = (id: string) => snapshot.assets.some((asset) => asset.id === id && asset.status !== 'Archived') || snapshot.services.some((service) => service.id === id);
  if (!sourceId || !targetId || sourceId === targetId || !validNode(sourceId) || !validNode(targetId) || !['Operational', 'Authentication', 'Data', 'Network', 'Infrastructure'].includes(type) || !criticality) return jsonError('Source, target, dependency type, dan criticality wajib valid.');
  if (snapshot.dependencies.some((dependency) => dependency.sourceId === sourceId && dependency.targetId === targetId && dependency.type === type)) return jsonError('Dependency yang sama sudah terdaftar.', 409);
  const dependency = { id: `dep-${randomUUID()}`, sourceId, targetId, type, criticality, description: boundedText(body.description) };
  const now = new Date().toISOString();
  const saved = updateSnapshot((current) => {
    const audit = appendAuditEvent(current.auditEvents, { id: `evt-${randomUUID()}`, actor: 'demo-operator', action: 'Dependency created', entityType: 'Dependency', entityId: dependency.id, timestamp: now, details: dependency });
    return { ...current, dependencies: [...current.dependencies, dependency], auditEvents: [...current.auditEvents, audit] };
  });
  return NextResponse.json({ dependency: saved.dependencies.at(-1) }, { status: 201 });
}
