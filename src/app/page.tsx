import type { Metadata } from 'next';
import { LandingPage } from '@/components/LandingPage';
import { getSnapshot } from '@/lib/store';

export const dynamic = 'force-dynamic';

const landingSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const metadata: Metadata = {
  title: 'Protect What Matters · MISI-GUARD',
  description: 'MISI-GUARD connects asset intelligence, dependency analysis, explainable risk, deterministic simulation, and prioritized decisions.',
  openGraph: {
    title: 'Protect What Matters · MISI-GUARD',
    description: 'Mission-aware cyber risk intelligence and decision support.',
    type: 'website',
    ...(landingSiteUrl ? { url: landingSiteUrl } : {}),
  },
};

export default function Home() {
  const snapshot = getSnapshot();
  const latestAssessments = snapshot.assets.map((asset) => snapshot.assessments.filter((assessment) => assessment.assetId === asset.id).at(-1)).filter(Boolean);
  const identitySimulation = snapshot.simulationRuns.find((simulation) => simulation.targetAssetId === 'ast-identity');
  const databaseAssessment = latestAssessments.find((assessment) => assessment?.assetId === 'ast-db-core');
  const highRiskAssets = latestAssessments.filter((assessment) => assessment && assessment.riskScore >= 45).length;
  const exposureLabel = (score: number) => ['MINIMAL', 'LOW', 'MODERATE', 'HIGH', 'VERY HIGH'][score - 1] ?? '—';
  const featuredAssetIds = ['ast-identity', 'ast-db-core', 'ast-app-core', 'ast-backup'];

  return <LandingPage data={{
    assetCount: snapshot.assets.length,
    serviceCount: snapshot.services.length,
    dependencyCount: snapshot.dependencies.length,
    highRiskAssets,
    identitySimulation: {
      impactedAssets: identitySimulation?.impactedAssetIds.length ?? 0,
      impactedServices: identitySimulation?.impactedServiceIds.length ?? 0,
      paths: identitySimulation?.dependencyPaths.length ?? 0,
      aggregateCriticality: identitySimulation?.aggregateCriticality ?? 0,
    },
    databaseAssessment: {
      exposure: databaseAssessment?.exposure ?? 0,
      vulnerabilitySeverity: databaseAssessment?.vulnerabilitySeverity ?? 0,
      assetCriticality: databaseAssessment?.assetCriticality ?? 0,
      likelihood: databaseAssessment?.likelihood ?? 0,
      impact: databaseAssessment?.impact ?? 0,
      dependencyReach: databaseAssessment?.dependencyReach ?? 0,
      riskScore: databaseAssessment?.riskScore ?? 0,
      riskLevel: databaseAssessment?.riskLevel ?? 'CRITICAL',
    },
    assets: featuredAssetIds.map((id) => {
      const asset = snapshot.assets.find((record) => record.id === id);
      return { name: asset?.name ?? id, type: asset?.type ?? 'Unknown', criticality: asset?.criticality ?? 0, exposureLabel: asset ? exposureLabel(asset.exposure) : '—' };
    }),
    recommendations: snapshot.recommendations.slice().sort((a, b) => b.priorityScore - a.priorityScore).slice(0, 4).map((recommendation) => ({
      title: recommendation.title,
      priorityScore: recommendation.priorityScore,
      riskLevel: recommendation.riskScore >= 70 ? 'CRITICAL' : recommendation.riskScore >= 45 ? 'HIGH' : recommendation.riskScore >= 25 ? 'MODERATE' : 'LOW',
      status: recommendation.status,
    })),
    openRecommendationCount: snapshot.recommendations.filter((recommendation) => recommendation.status !== 'Closed').length,
  }} />;
}
