import { appendAuditEvent } from './audit';
import { graphNodes, traverseImpact } from './graph';
import { calculatePriority } from './priority';
import { calculateDependencyReach, calculateRiskAssessment } from './scoring';
import type { Asset, Dependency, DatabaseSnapshot, Recommendation, Scenario, Score, Service, SimulationRun } from './types';

export const SEEDED_AT = '2026-11-15T08:00:00.000Z';

function asset(id: string, name: string, type: string, zone: string, owner: string, criticality: Score, exposure: Score, vulnerabilitySeverity: Score, description: string): Asset {
  return { id, name, type, zone, owner, criticality, exposure, vulnerabilitySeverity, description, status: 'Operational', createdAt: SEEDED_AT, updatedAt: SEEDED_AT, lastAssessmentAt: SEEDED_AT };
}

function service(id: string, name: string, criticality: Score, description: string): Service {
  return { id, name, criticality, description, status: 'Operational' };
}

function dependency(id: string, sourceId: string, targetId: string, type: Dependency['type'], criticality: Score, description: string): Dependency {
  return { id, sourceId, targetId, type, criticality, description };
}

const assets: Asset[] = [
  asset('ast-identity', 'Identity Server', 'Identity Service', 'Core / IAM', 'Platform Security', 5, 4, 4, 'Layanan autentikasi terpusat untuk aplikasi internal.'),
  asset('ast-app-core', 'Application Server Core', 'Application', 'Core / App', 'Application Team', 5, 4, 4, 'Application utama untuk koordinasi operasi digital.'),
  asset('ast-db-core', 'Operational Database', 'Database', 'Core / Data', 'Data Platform', 5, 5, 5, 'Database transaksional untuk data operasi dan personel.'),
  asset('ast-backup', 'Backup Storage Vault', 'Storage', 'Recovery / Backup', 'Infrastructure', 5, 3, 4, 'Vault backup offline untuk pemulihan aset kritikal.'),
  asset('ast-gateway', 'Internal Network Gateway', 'Network Device', 'Perimeter / Internal', 'Network Operations', 5, 5, 4, 'Gateway jaringan internal yang menjadi jalur utama antar-zona.'),
  asset('ast-monitor', 'Monitoring Server', 'Security Infrastructure', 'Security / Monitoring', 'SOC Lab', 4, 3, 3, 'Kolektor health check dan metrik layanan.'),
  asset('ast-dns', 'Internal DNS Service', 'Network Device', 'Core / Network', 'Network Operations', 4, 4, 3, 'Resolusi nama internal untuk aplikasi dan endpoint.'),
  asset('ast-api', 'Internal Operations API', 'Application', 'Core / API', 'Application Team', 4, 4, 4, 'API integrasi antara aplikasi dan layanan operasional.'),
  asset('ast-docs', 'Document Management Server', 'Application', 'Core / Collaboration', 'Knowledge Management', 4, 3, 3, 'Repository dokumen prosedur dan artefak operasional.'),
  asset('ast-storage', 'Shared File Storage', 'Storage', 'Core / Collaboration', 'Infrastructure', 3, 3, 4, 'Penyimpanan bersama untuk dokumen non-transaksional.'),
  asset('ast-firewall', 'Segmentation Firewall', 'Security Infrastructure', 'Perimeter / Internal', 'Network Operations', 5, 4, 3, 'Kontrol segmentasi antar-zona jaringan.'),
  asset('ast-vpn', 'Remote Access VPN', 'Network Device', 'Perimeter / Remote', 'Network Operations', 4, 5, 4, 'Akses remote terkontrol untuk pengguna berwenang.'),
  asset('ast-endpoint-ops', 'Operations Endpoint Pool', 'Endpoint', 'Operations / Endpoint', 'Operations Lead', 3, 3, 3, 'Kumpulan endpoint kerja untuk tim operasi.'),
  asset('ast-endpoint-admin', 'Admin Workstation Pool', 'Endpoint', 'Admin / Endpoint', 'Platform Security', 4, 4, 4, 'Endpoint dengan hak administratif terbatas.'),
  asset('ast-endpoint-lab', 'Laboratory Endpoint Pool', 'Endpoint', 'Lab / Endpoint', 'Research Lab', 2, 4, 4, 'Endpoint laboratorium untuk pengujian terisolasi.'),
  asset('ast-siem', 'Security Event Collector', 'Security Infrastructure', 'Security / Monitoring', 'SOC Lab', 4, 4, 4, 'Kolektor event keamanan untuk analisis lokal.'),
  asset('ast-mail', 'Internal Mail Relay', 'Application', 'Core / Collaboration', 'Collaboration Team', 3, 3, 3, 'Relay email internal untuk komunikasi organisasi.'),
  asset('ast-file', 'Recovery File Service', 'Storage', 'Recovery / Backup', 'Infrastructure', 3, 2, 3, 'Service file yang direplikasi ke backup vault.'),
  asset('ast-hr', 'Personnel Registry', 'Database', 'Core / Data', 'Personnel Services', 4, 3, 3, 'Registry personel sintetis untuk demo layanan internal.'),
  asset('ast-remote', 'Remote Operations Portal', 'Application', 'Perimeter / Remote', 'Application Team', 3, 5, 4, 'Portal remote untuk akses workflow tertentu.'),
];

const services: Service[] = [
  service('svc-command', 'Command Operations', 5, 'Layanan koordinasi operasi digital.'),
  service('svc-personnel', 'Personnel Services', 4, 'Layanan administrasi dan registry personel.'),
  service('svc-logistics', 'Logistics & Document', 4, 'Layanan dokumen dan workflow logistik.'),
  service('svc-monitoring', 'Security Monitoring', 5, 'Layanan observability dan pemantauan keamanan.'),
  service('svc-collaboration', 'Internal Collaboration', 3, 'Layanan komunikasi dan kolaborasi internal.'),
];

const dependencies: Dependency[] = [
  dependency('dep-001', 'ast-gateway', 'ast-firewall', 'Network', 5, 'Gateway melewati kontrol segmentasi firewall.'),
  dependency('dep-002', 'ast-firewall', 'ast-identity', 'Infrastructure', 5, 'Identity berada di belakang firewall segmentasi.'),
  dependency('dep-003', 'ast-gateway', 'ast-dns', 'Network', 4, 'Gateway menyediakan jalur resolusi internal.'),
  dependency('dep-004', 'ast-identity', 'ast-app-core', 'Authentication', 5, 'Core app menggunakan identity terpusat.'),
  dependency('dep-005', 'ast-identity', 'ast-api', 'Authentication', 4, 'API memvalidasi token melalui identity.'),
  dependency('dep-006', 'ast-identity', 'ast-docs', 'Authentication', 4, 'Document server menggunakan identity terpusat.'),
  dependency('dep-007', 'ast-identity', 'ast-vpn', 'Authentication', 4, 'VPN membutuhkan identity untuk akses remote.'),
  dependency('dep-008', 'ast-dns', 'ast-app-core', 'Network', 4, 'Core app menggunakan DNS internal.'),
  dependency('dep-009', 'ast-dns', 'ast-api', 'Network', 4, 'API menggunakan DNS internal.'),
  dependency('dep-010', 'ast-db-core', 'ast-app-core', 'Data', 5, 'Core app membaca dan menulis database operasi.'),
  dependency('dep-011', 'ast-db-core', 'ast-api', 'Data', 5, 'API mengakses database operasi.'),
  dependency('dep-012', 'ast-db-core', 'ast-docs', 'Data', 4, 'Metadata dokumen disimpan pada database operasi.'),
  dependency('dep-013', 'ast-backup', 'ast-db-core', 'Infrastructure', 5, 'Database direplikasi ke backup vault.'),
  dependency('dep-014', 'ast-backup', 'ast-docs', 'Infrastructure', 4, 'Document server memakai backup vault.'),
  dependency('dep-015', 'ast-storage', 'ast-docs', 'Data', 4, 'Dokumen konten disimpan pada shared storage.'),
  dependency('dep-016', 'ast-hr', 'svc-personnel', 'Operational', 4, 'Personnel Services bergantung pada registry.'),
  dependency('dep-017', 'ast-app-core', 'svc-command', 'Operational', 5, 'Command Operations bergantung pada core app.'),
  dependency('dep-018', 'ast-api', 'svc-command', 'Operational', 5, 'Command Operations menggunakan API integrasi.'),
  dependency('dep-019', 'ast-db-core', 'svc-command', 'Data', 5, 'Command Operations bergantung pada data operasi.'),
  dependency('dep-020', 'ast-docs', 'svc-logistics', 'Operational', 4, 'Logistics menggunakan document management.'),
  dependency('dep-021', 'ast-file', 'svc-logistics', 'Data', 3, 'Logistics membaca recovery file service.'),
  dependency('dep-022', 'ast-siem', 'svc-monitoring', 'Operational', 5, 'Security Monitoring membaca event collector.'),
  dependency('dep-023', 'ast-monitor', 'svc-monitoring', 'Operational', 5, 'Security Monitoring bergantung pada monitoring server.'),
  dependency('dep-024', 'ast-mail', 'svc-collaboration', 'Operational', 3, 'Internal Collaboration menggunakan mail relay.'),
  dependency('dep-025', 'ast-vpn', 'ast-remote', 'Network', 4, 'Remote portal tersedia melalui VPN.'),
  dependency('dep-026', 'ast-remote', 'svc-command', 'Operational', 4, 'Workflow remote menjadi bagian dari command operations.'),
  dependency('dep-027', 'ast-gateway', 'ast-vpn', 'Network', 4, 'VPN melewati internal gateway.'),
  dependency('dep-028', 'ast-siem', 'ast-monitor', 'Data', 4, 'Monitoring server mengirim event ke collector.'),
];

function buildRecommendation(assetRecord: Asset, assessment: ReturnType<typeof calculateRiskAssessment>, dependencyScore: number, index: number): Recommendation {
  const normalizedImpactScore = assessment.impact * 20;
  const dependencyCriticalityScore = dependencyScore * 20;
  const priorityScore = calculatePriority({ riskScore: assessment.riskScore, normalizedImpactScore, dependencyCriticalityScore });
  const mitigation = assetRecord.id === 'ast-db-core' ? 'Verifikasi kontrol akses database dan lakukan patching pada komponen yang terekspos.' : assetRecord.id === 'ast-backup' ? 'Verifikasi integritas backup dan uji prosedur recovery berkala.' : 'Review privilege, monitoring coverage, dan jalur recovery asset.';
  return {
    id: `rec-${String(index + 1).padStart(3, '0')}`,
    findingId: assessment.id,
    assetId: assetRecord.id,
    title: `Prioritaskan penguatan ${assetRecord.name}`,
    reason: assessment.explanation,
    suggestedMitigation: mitigation,
    urgency: assessment.riskLevel === 'CRITICAL' ? 'Immediate' : assessment.riskLevel === 'HIGH' ? 'Within 7 days' : 'Within 30 days',
    effort: assetRecord.id === 'ast-gateway' || assetRecord.id === 'ast-db-core' ? 'High' : 'Medium',
    responsibleRole: assetRecord.owner,
    status: 'Open',
    riskScore: assessment.riskScore,
    impactScore: normalizedImpactScore,
    dependencyCriticalityScore,
    priorityScore,
    createdAt: SEEDED_AT,
    updatedAt: SEEDED_AT,
  };
}

function buildSimulation(scenario: Scenario, index: number): SimulationRun {
  const nodes = graphNodes(assets, services);
  const traversal = traverseImpact(scenario.targetAssetId, nodes, dependencies);
  const impactedNodes = traversal.impactedNodeIds.map((id) => nodes.find((node) => node.id === id)).filter(Boolean);
  const aggregateCriticality = impactedNodes.reduce((total, node) => total + (node?.criticality ?? 0), 0);
  return {
    id: `sim-${String(index + 1).padStart(3, '0')}`,
    scenarioId: scenario.id,
    targetAssetId: scenario.targetAssetId,
    impactedNodeIds: traversal.impactedNodeIds,
    impactedAssetIds: traversal.impactedAssetIds,
    impactedServiceIds: traversal.impactedServiceIds,
    dependencyPaths: traversal.paths,
    aggregateCriticality,
    criticalNodeIds: impactedNodes.filter((node) => (node?.criticality ?? 0) >= 4).map((node) => node!.id),
    assumptions: ['Skenario hipotetis pada environment sintetis.', 'Tidak ada perubahan status produksi atau eksekusi tindakan infrastruktur.', `Durasi asumsi: ${scenario.durationHours ?? 4} jam.`],
    recommendedActions: ['Validasi jalur dependency dan owner terkait.', 'Aktifkan prosedur service recovery yang terdokumentasi.', 'Review monitoring dan backup untuk node prioritas.'],
    createdAt: SEEDED_AT,
  };
}

export function buildSeedSnapshot(): DatabaseSnapshot {
  const assessments = assets.map((record) => {
    const reach = calculateDependencyReach(record.id, assets, services, dependencies);
    return calculateRiskAssessment(record, reach.dependencyReach, SEEDED_AT);
  });
  const recommendationSource = assessments.filter((assessment) => assessment.riskLevel === 'CRITICAL' || assessment.riskLevel === 'HIGH').sort((a, b) => b.riskScore - a.riskScore).slice(0, 10);
  const recommendations = recommendationSource.map((assessment, index) => buildRecommendation(assets.find((record) => record.id === assessment.assetId)!, assessment, assessment.dependencyReach, index));
  const scenarios: Scenario[] = [
    { id: 'scenario-identity', name: 'Identity Service Disruption', targetAssetId: 'ast-identity', type: 'Asset Unavailability', severity: 5, description: 'Identity service menjadi unavailable selama jam operasi.', durationHours: 4, createdAt: SEEDED_AT },
    { id: 'scenario-database', name: 'Critical Database Exposure', targetAssetId: 'ast-db-core', type: 'Suspected Compromise', severity: 5, description: 'Database kritikal memiliki exposure dan vulnerability severity tinggi.', durationHours: 2, createdAt: SEEDED_AT },
    { id: 'scenario-backup', name: 'Backup Infrastructure Failure', targetAssetId: 'ast-backup', type: 'Infrastructure Failure', severity: 4, description: 'Backup vault tidak tersedia saat proses recovery dibutuhkan.', durationHours: 8, createdAt: SEEDED_AT },
  ];
  const simulationRuns = scenarios.map(buildSimulation);
  let auditEvents = [] as DatabaseSnapshot['auditEvents'];
  const auditInputs = [
    ['evt-001', 'Asset created', 'Asset', 'ast-identity'],
    ['evt-002', 'Risk assessment generated', 'RiskAssessment', assessments[0].id],
    ['evt-003', 'Simulation executed', 'SimulationRun', simulationRuns[0].id],
    ['evt-004', 'Recommendation created', 'Recommendation', recommendations[0]?.id ?? 'rec-001'],
    ['evt-005', 'Dependency graph seeded', 'Dependency', dependencies[0].id],
  ] as const;
  for (const [id, action, entityType, entityId] of auditInputs) {
    auditEvents = [...auditEvents, appendAuditEvent(auditEvents, { id, actor: 'demo-operator', action, entityType, entityId, timestamp: SEEDED_AT, details: { synthetic: true, source: 'deterministic-seed' } })];
  }
  return { version: 1, organization: 'Unit Operasi Digital — Simulation Environment', assets, services, dependencies, assessments, scenarios, simulationRuns, recommendations, incidents: [], auditEvents };
}
