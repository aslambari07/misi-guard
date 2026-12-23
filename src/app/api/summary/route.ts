import { NextResponse } from 'next/server';
import { getSnapshot } from '@/lib/store';

export async function GET() {
  const snapshot = getSnapshot();
  const activeAssets = snapshot.assets.filter((asset) => asset.status !== 'Archived');
  const latestByAsset = new Map<string, typeof snapshot.assessments[number]>();
  for (const assessment of snapshot.assessments) {
    const current = latestByAsset.get(assessment.assetId);
    if (!current || current.createdAt < assessment.createdAt) latestByAsset.set(assessment.assetId, assessment);
  }
  const assessments = [...latestByAsset.values()];
  const riskDistribution = ['LOW', 'MODERATE', 'HIGH', 'CRITICAL'].map((level) => ({ level, count: assessments.filter((assessment) => assessment.riskLevel === level).length }));
  const topDependencies = snapshot.dependencies.map((dependency) => ({
    ...dependency,
    sourceName: snapshot.assets.find((asset) => asset.id === dependency.sourceId)?.name ?? snapshot.services.find((service) => service.id === dependency.sourceId)?.name ?? dependency.sourceId,
    targetName: snapshot.assets.find((asset) => asset.id === dependency.targetId)?.name ?? snapshot.services.find((service) => service.id === dependency.targetId)?.name ?? dependency.targetId,
  })).sort((a, b) => b.criticality - a.criticality).slice(0, 5);
  return NextResponse.json({
    organization: snapshot.organization,
    metrics: {
      totalAssets: activeAssets.length,
      criticalAssets: activeAssets.filter((asset) => asset.criticality === 5).length,
      totalServices: snapshot.services.length,
      highRiskAssets: assessments.filter((assessment) => assessment.riskLevel === 'HIGH' || assessment.riskLevel === 'CRITICAL').length,
      openFindings: snapshot.recommendations.filter((recommendation) => recommendation.status !== 'Closed').length,
      mitigationProgress: snapshot.recommendations.length ? Math.round((snapshot.recommendations.filter((recommendation) => recommendation.status === 'Closed').length / snapshot.recommendations.length) * 100) : 0,
    },
    riskDistribution,
    priorityAttention: snapshot.recommendations.sort((a, b) => b.priorityScore - a.priorityScore).slice(0, 5),
    recentSimulations: snapshot.simulationRuns.slice(-4).reverse(),
    topDependencies,
    recentAudit: snapshot.auditEvents.slice(-5).reverse(),
  });
}
