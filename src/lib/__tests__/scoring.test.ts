import { describe, expect, it } from 'vitest';
import {
  calculateImpact,
  calculateLikelihood,
  calculateRiskScore,
  calculateRiskAssessment,
  classifyRisk,
  calculateDependencyReach,
} from '../scoring';
import { calculatePriority, priorityBreakdown } from '../priority';
import type { Asset, Dependency, Service } from '../types';

const asset = (id: string, criticality: 1 | 2 | 3 | 4 | 5): Asset => ({
  id,
  name: id,
  type: 'Server',
  description: '',
  zone: 'Core',
  owner: 'Ops',
  criticality,
  exposure: 4,
  vulnerabilitySeverity: 4,
  status: 'Operational',
  createdAt: '2026-11-15T00:00:00.000Z',
  updatedAt: '2026-11-15T00:00:00.000Z',
});

describe('explainable risk model', () => {
  it('calculates likelihood, impact, and score with the specified formulas', () => {
    expect(calculateLikelihood(4, 5)).toBe(5);
    expect(calculateImpact(5, 4)).toBe(5);
    expect(calculateRiskScore(5, 5)).toBe(100);
    expect(calculateRiskAssessment(asset('a-1', 5), 4, '2026-11-15T10:00:00.000Z')).toMatchObject({
      likelihood: 4,
      impact: 5,
      riskScore: 80,
      riskLevel: 'CRITICAL',
      modelVersion: 'MISI-RISK-1.0',
    });
  });

  it('honors all classification boundaries', () => {
    expect(classifyRisk(24)).toBe('LOW');
    expect(classifyRisk(25)).toBe('MODERATE');
    expect(classifyRisk(44)).toBe('MODERATE');
    expect(classifyRisk(45)).toBe('HIGH');
    expect(classifyRisk(69)).toBe('HIGH');
    expect(classifyRisk(70)).toBe('CRITICAL');
  });

  it('counts unique downstream assets once across duplicate paths', () => {
    const assets = [asset('root', 5), asset('a', 4), asset('b', 3), asset('c', 5)];
    const services: Service[] = [{ id: 'svc', name: 'Service', description: '', criticality: 5, status: 'Operational' }];
    const dependencies: Dependency[] = [
      { id: 'd1', sourceId: 'root', targetId: 'svc', type: 'Authentication', criticality: 5, description: '' },
      { id: 'd2', sourceId: 'root', targetId: 'a', type: 'Data', criticality: 4, description: '' },
      { id: 'd3', sourceId: 'svc', targetId: 'a', type: 'Operational', criticality: 4, description: '' },
      { id: 'd4', sourceId: 'a', targetId: 'b', type: 'Infrastructure', criticality: 3, description: '' },
      { id: 'd5', sourceId: 'b', targetId: 'c', type: 'Network', criticality: 5, description: '' },
      { id: 'd6', sourceId: 'root', targetId: 'c', type: 'Data', criticality: 5, description: '' },
    ];
    expect(calculateDependencyReach('root', assets, services, dependencies)).toMatchObject({
      totalDownstreamCriticality: 12,
      dependencyReach: 3,
      downstreamAssetIds: ['a', 'c', 'b'],
    });
  });

  it('returns the minimum dependency reach for an isolated asset', () => {
    expect(calculateDependencyReach('isolated', [asset('isolated', 5)], [], [])).toEqual({
      dependencyReach: 1,
      totalDownstreamCriticality: 0,
      downstreamAssetIds: [],
    });
  });

  it('calculates decision priority from normalized inputs with an exact breakdown', () => {
    expect(calculatePriority({ riskScore: 80, normalizedImpactScore: 60, dependencyCriticalityScore: 40 })).toBe(66);
    expect(priorityBreakdown({ riskScore: 80, normalizedImpactScore: 60, dependencyCriticalityScore: 40 })).toEqual({
      riskContribution: 40,
      impactContribution: 18,
      dependencyContribution: 8,
      total: 66,
    });
  });
});
