export type Score = 1 | 2 | 3 | 4 | 5;
export type RiskLevel = 'LOW' | 'MODERATE' | 'HIGH' | 'CRITICAL';
export type AssetStatus = 'Operational' | 'Degraded' | 'Archived';
export type NodeType = 'asset' | 'service';
export type DependencyType = 'Operational' | 'Authentication' | 'Data' | 'Network' | 'Infrastructure';

export interface Asset {
  id: string;
  name: string;
  type: string;
  description: string;
  zone: string;
  owner: string;
  criticality: Score;
  exposure: Score;
  vulnerabilitySeverity: Score;
  status: AssetStatus;
  createdAt: string;
  updatedAt: string;
  lastAssessmentAt?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  criticality: Score;
  status: 'Operational' | 'Degraded';
}

export interface Dependency {
  id: string;
  sourceId: string;
  targetId: string;
  type: DependencyType;
  criticality: Score;
  description: string;
}

export interface GraphNode {
  id: string;
  name: string;
  nodeType: NodeType;
  criticality: Score;
}

export interface RiskAssessment {
  id: string;
  assetId: string;
  exposure: Score;
  vulnerabilitySeverity: Score;
  assetCriticality: Score;
  dependencyReach: Score;
  likelihood: Score;
  impact: Score;
  riskScore: number;
  riskLevel: RiskLevel;
  explanation: string;
  modelVersion: string;
  createdAt: string;
}

export interface Scenario {
  id: string;
  name: string;
  targetAssetId: string;
  type: 'Asset Unavailability' | 'Suspected Compromise' | 'Service Disruption' | 'Infrastructure Failure';
  severity: Score;
  description: string;
  durationHours?: number;
  createdAt: string;
}

export interface SimulationRun {
  id: string;
  scenarioId: string;
  targetAssetId: string;
  impactedNodeIds: string[];
  impactedAssetIds: string[];
  impactedServiceIds: string[];
  dependencyPaths: string[][];
  aggregateCriticality: number;
  criticalNodeIds: string[];
  assumptions: string[];
  recommendedActions: string[];
  createdAt: string;
}

export interface Recommendation {
  id: string;
  findingId: string;
  assetId: string;
  title: string;
  reason: string;
  suggestedMitigation: string;
  urgency: 'Immediate' | 'Within 7 days' | 'Within 30 days';
  effort: 'Low' | 'Medium' | 'High';
  responsibleRole: string;
  status: 'Open' | 'In progress' | 'Accepted' | 'Closed';
  riskScore: number;
  impactScore: number;
  dependencyCriticalityScore: number;
  priorityScore: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuditEvent {
  id: string;
  actor: string;
  action: string;
  entityType: string;
  entityId: string;
  timestamp: string;
  details: Record<string, unknown>;
  previousHash: string;
  currentHash: string;
}

export interface Incident {
  id: string;
  title: string;
  status: 'Open' | 'Investigating' | 'Mitigating' | 'Resolved' | 'Closed';
  classification: string;
  assetIds: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface DatabaseSnapshot {
  version: 1;
  organization: string;
  assets: Asset[];
  services: Service[];
  dependencies: Dependency[];
  assessments: RiskAssessment[];
  scenarios: Scenario[];
  simulationRuns: SimulationRun[];
  recommendations: Recommendation[];
  incidents: Incident[];
  auditEvents: AuditEvent[];
  auditEventCount?: number;
  auditHeadHash?: string;
}
