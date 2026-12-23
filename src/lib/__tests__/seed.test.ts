import { describe, expect, it } from 'vitest';
import { buildSeedSnapshot } from '../seed';
import { verifyAuditChain } from '../audit';

describe('deterministic demonstration dataset', () => {
  it('contains the required synthetic vertical-slice coverage', () => {
    const snapshot = buildSeedSnapshot();
    expect(snapshot.assets).toHaveLength(20);
    expect(snapshot.services).toHaveLength(5);
    expect(snapshot.dependencies.length).toBeGreaterThanOrEqual(20);
    expect(snapshot.scenarios).toHaveLength(3);
    expect(snapshot.recommendations.length).toBeGreaterThanOrEqual(8);
    expect(snapshot.assessments).toHaveLength(20);
    expect(verifyAuditChain(snapshot.auditEvents).valid).toBe(true);
  });

  it('keeps the identity scenario multi-hop and deterministic', () => {
    const snapshot = buildSeedSnapshot();
    const simulation = snapshot.simulationRuns.find((run) => run.scenarioId === 'scenario-identity');
    expect(simulation?.impactedServiceIds).toEqual(['svc-command', 'svc-logistics']);
    expect(simulation?.impactedAssetIds).toContain('ast-remote');
    expect(simulation?.dependencyPaths.length).toBe(7);
  });
});
