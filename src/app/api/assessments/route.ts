import { randomUUID } from 'node:crypto';
import { NextResponse } from 'next/server';
import { appendAuditEvent } from '@/lib/audit';
import { jsonError, readJsonObject, scoreValue } from '@/lib/http';
import { getSnapshot, updateSnapshot } from '@/lib/store';
import { calculateDependencyReach, calculateRiskAssessment } from '@/lib/scoring';

export async function GET(request: Request) {
  const assetId = new URL(request.url).searchParams.get('assetId');
  const snapshot = getSnapshot();
  return NextResponse.json({ assessments: snapshot.assessments.filter((assessment) => !assetId || assessment.assetId === assetId), assets: snapshot.assets });
}

export async function POST(request: Request) {
  const body = await readJsonObject(request);
  if (!body) return jsonError('Payload JSON tidak valid.');
  const assetId = typeof body.assetId === 'string' ? body.assetId : '';
  const snapshot = getSnapshot();
  const asset = snapshot.assets.find((item) => item.id === assetId && item.status !== 'Archived');
  if (!asset) return jsonError('Asset aktif tidak ditemukan.', 404);
  const overrideExposure = body.exposure === undefined ? asset.exposure : scoreValue(body.exposure);
  const overrideVulnerability = body.vulnerabilitySeverity === undefined ? asset.vulnerabilitySeverity : scoreValue(body.vulnerabilitySeverity);
  if (!overrideExposure || !overrideVulnerability) return jsonError('Exposure dan vulnerability severity harus bernilai 1–5.');
  const assessedAsset = { ...asset, exposure: overrideExposure, vulnerabilitySeverity: overrideVulnerability };
  const now = new Date().toISOString();
  const assessment = calculateRiskAssessment(assessedAsset, calculateDependencyReach(asset.id, snapshot.assets, snapshot.services, snapshot.dependencies).dependencyReach, now);
  const saved = updateSnapshot((current) => {
    const audit = appendAuditEvent(current.auditEvents, { id: `evt-${randomUUID()}`, actor: 'demo-operator', action: 'Risk assessment generated', entityType: 'RiskAssessment', entityId: assessment.id, timestamp: now, details: { assetId, modelVersion: assessment.modelVersion, riskScore: assessment.riskScore } });
    return { ...current, assessments: [...current.assessments, assessment], assets: current.assets.map((item) => item.id === assetId ? { ...item, lastAssessmentAt: now, updatedAt: now } : item), auditEvents: [...current.auditEvents, audit] };
  });
  return NextResponse.json({ assessment: saved.assessments.at(-1) }, { status: 201 });
}
