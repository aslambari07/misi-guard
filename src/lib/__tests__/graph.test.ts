import { describe, expect, it } from 'vitest';
import { traverseImpact } from '../graph';
import type { Dependency, GraphNode } from '../types';

const nodes: GraphNode[] = [
  { id: 'identity', name: 'Identity Server', nodeType: 'asset', criticality: 5 },
  { id: 'app', name: 'Internal App', nodeType: 'asset', criticality: 4 },
  { id: 'service', name: 'Command Service', nodeType: 'service', criticality: 5 },
  { id: 'loop', name: 'Loop Node', nodeType: 'asset', criticality: 2 },
];

const dependencies: Dependency[] = [
  { id: '1', sourceId: 'identity', targetId: 'app', type: 'Authentication', criticality: 5, description: '' },
  { id: '2', sourceId: 'app', targetId: 'service', type: 'Operational', criticality: 4, description: '' },
  { id: '3', sourceId: 'service', targetId: 'app', type: 'Data', criticality: 3, description: '' },
  { id: '4', sourceId: 'app', targetId: 'loop', type: 'Network', criticality: 2, description: '' },
  { id: '5', sourceId: 'loop', targetId: 'identity', type: 'Infrastructure', criticality: 2, description: '' },
];

describe('dependency traversal', () => {
  it('returns unique downstream nodes, services, and shortest paths', () => {
    const result = traverseImpact('identity', nodes, dependencies);
    expect(result.impactedNodeIds).toEqual(['app', 'service', 'loop']);
    expect(result.impactedServiceIds).toEqual(['service']);
    expect(result.paths).toEqual([
      ['identity', 'app'],
      ['identity', 'app', 'service'],
      ['identity', 'app', 'loop'],
    ]);
  });

  it('terminates safely when a graph contains a cycle', () => {
    const result = traverseImpact('app', nodes, dependencies);
    expect(result.impactedNodeIds).toEqual(['service', 'loop', 'identity']);
    expect(new Set(result.impactedNodeIds).size).toBe(result.impactedNodeIds.length);
  });
});
