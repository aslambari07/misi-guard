import { traverseImpact } from './graph';
import type { Asset, Dependency, RiskAssessment, RiskLevel, Score, Service } from './types';

export const RISK_MODEL_VERSION = 'MISI-RISK-1.0';

const clampScore = (value: number): Score => Math.max(1, Math.min(5, Math.round(value))) as Score;

export function calculateLikelihood(exposure: Score, vulnerabilitySeverity: Score): Score {
  return clampScore(Math.ceil((exposure + vulnerabilitySeverity) / 2));
}

export function calculateImpact(assetCriticality: Score, dependencyReach: Score): Score {
  return clampScore(Math.ceil(0.7 * assetCriticality + 0.3 * dependencyReach));
}

export function calculateRiskScore(likelihood: Score, impact: Score): number {
  return likelihood * impact * 4;
}

export function classifyRisk(riskScore: number): RiskLevel {
  if (riskScore <= 24) return 'LOW';
  if (riskScore <= 44) return 'MODERATE';
  if (riskScore <= 69) return 'HIGH';
  return 'CRITICAL';
}

function scaleLabel(score: Score): string {
  return ['sangat rendah', 'rendah', 'sedang', 'tinggi', 'sangat tinggi'][score - 1];
}

export function calculateRiskAssessment(asset: Asset, dependencyReach: Score, createdAt = new Date().toISOString()): RiskAssessment {
  const likelihood = calculateLikelihood(asset.exposure, asset.vulnerabilitySeverity);
  const impact = calculateImpact(asset.criticality, dependencyReach);
  const riskScore = calculateRiskScore(likelihood, impact);
  const riskLevel = classifyRisk(riskScore);
  const dependentPhrase = dependencyReach > 1
    ? `jangkauan dependency mencapai ${dependencyReach}/5 karena terdapat layanan atau aset penting yang bergantung padanya`
    : 'tidak ada downstream dependent yang terdaftar';
  return {
    id: `assessment-${asset.id}-${createdAt}`,
    assetId: asset.id,
    exposure: asset.exposure,
    vulnerabilitySeverity: asset.vulnerabilitySeverity,
    assetCriticality: asset.criticality,
    dependencyReach,
    likelihood,
    impact,
    riskScore,
    riskLevel,
    explanation: `${asset.name} memperoleh klasifikasi ${riskLevel} karena exposure ${scaleLabel(asset.exposure)}, vulnerability severity ${scaleLabel(asset.vulnerabilitySeverity)} dan ${dependentPhrase}. Likelihood ${likelihood}/5 × impact ${impact}/5 menghasilkan Risk Score ${riskScore}/100.`,
    modelVersion: RISK_MODEL_VERSION,
    createdAt,
  };
}

export function calculateDependencyReach(assetId: string, assets: Asset[], services: Service[], dependencies: Dependency[]): { dependencyReach: Score; totalDownstreamCriticality: number; downstreamAssetIds: string[] } {
  const nodes = [
    ...assets.map((asset) => ({ id: asset.id, name: asset.name, nodeType: 'asset' as const, criticality: asset.criticality })),
    ...services.map((service) => ({ id: service.id, name: service.name, nodeType: 'service' as const, criticality: service.criticality })),
  ];
  const traversal = traverseImpact(assetId, nodes, dependencies);
  const downstreamAssetIds = traversal.impactedAssetIds;
  const totalDownstreamCriticality = downstreamAssetIds.reduce((total, id) => total + (assets.find((asset) => asset.id === id)?.criticality ?? 0), 0);
  const dependencyReach = Math.min(5, 1 + Math.floor(totalDownstreamCriticality / 5)) as Score;
  return { dependencyReach, totalDownstreamCriticality, downstreamAssetIds };
}
