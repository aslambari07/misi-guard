import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditEvent } from '@/lib/audit';
import { ASSET_TYPES, boundedText, jsonError, readJsonObject, scoreValue, textValue } from '@/lib/http';
import { getSnapshot, updateSnapshot } from '@/lib/store';
import type { Asset } from '@/lib/types';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = (url.searchParams.get('q') ?? '').toLowerCase();
  const type = url.searchParams.get('type');
  const snapshot = getSnapshot();
  const assets = snapshot.assets.filter((asset) => asset.status !== 'Archived').filter((asset) => !query || `${asset.name} ${asset.type} ${asset.owner} ${asset.zone}`.toLowerCase().includes(query)).filter((asset) => !type || asset.type === type);
  return NextResponse.json({ assets, services: snapshot.services, dependencies: snapshot.dependencies });
}

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return jsonError('Payload JSON tidak valid.');
  const name = boundedText(body.name);
  const type = textValue(body.type, 'Other');
  const owner = textValue(body.owner, 'Unassigned');
  const criticality = scoreValue(body.criticality);
  const exposure = scoreValue(body.exposure);
  const vulnerabilitySeverity = scoreValue(body.vulnerabilitySeverity);
  if (!name || !ASSET_TYPES.includes(type as typeof ASSET_TYPES[number]) || !criticality || !exposure || !vulnerabilitySeverity) return jsonError('Nama, type, criticality, exposure, dan vulnerability severity wajib valid.');
  const now = new Date().toISOString();
  const asset: Asset = { id: `ast-${randomUUID()}`, name, type, description: boundedText(body.description), zone: boundedText(body.zone, 'Unassigned', 120), owner: boundedText(owner, 'Unassigned', 120), criticality, exposure, vulnerabilitySeverity, status: 'Operational', createdAt: now, updatedAt: now };
  const snapshot = updateSnapshot((current) => {
    const audit = appendAuditEvent(current.auditEvents, { id: `evt-${randomUUID()}`, actor: 'demo-operator', action: 'Asset created', entityType: 'Asset', entityId: asset.id, timestamp: now, details: { name: asset.name } });
    return { ...current, assets: [...current.assets, asset], auditEvents: [...current.auditEvents, audit] };
  });
  return NextResponse.json({ asset: snapshot.assets.find((item) => item.id === asset.id) }, { status: 201 });
}
