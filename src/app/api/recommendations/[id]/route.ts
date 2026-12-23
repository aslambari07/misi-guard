import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditEvent } from '@/lib/audit';
import { jsonError, readJsonObject, textValue } from '@/lib/http';
import { getSnapshot, updateSnapshot } from '@/lib/store';

const statuses = ['Open', 'In progress', 'Accepted', 'Closed'] as const;

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await readJsonObject(request);
  if (!body) return jsonError('Payload JSON tidak valid.');
  const status = textValue(body.status) as typeof statuses[number];
  if (!statuses.includes(status)) return jsonError('Status rekomendasi tidak valid.');
  const current = getSnapshot();
  if (!current.recommendations.some((recommendation) => recommendation.id === id)) return jsonError('Rekomendasi tidak ditemukan.', 404);
  const now = new Date().toISOString();
  const saved = updateSnapshot((snapshot) => {
    const audit = appendAuditEvent(snapshot.auditEvents, { id: `evt-${randomUUID()}`, actor: 'demo-operator', action: 'Recommendation updated', entityType: 'Recommendation', entityId: id, timestamp: now, details: { status } });
    return { ...snapshot, recommendations: snapshot.recommendations.map((recommendation) => recommendation.id === id ? { ...recommendation, status, updatedAt: now } : recommendation), auditEvents: [...snapshot.auditEvents, audit] };
  });
  return NextResponse.json({ recommendation: saved.recommendations.find((recommendation) => recommendation.id === id) });
}
