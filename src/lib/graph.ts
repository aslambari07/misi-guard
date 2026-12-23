import type { Dependency, GraphNode } from './types';

export interface ImpactTraversal {
  impactedNodeIds: string[];
  impactedAssetIds: string[];
  impactedServiceIds: string[];
  paths: string[][];
}

export function traverseImpact(targetId: string, nodes: GraphNode[], dependencies: Dependency[]): ImpactTraversal {
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const adjacency = new Map<string, Dependency[]>();
  for (const dependency of [...dependencies].sort((a, b) => a.id.localeCompare(b.id))) {
    const current = adjacency.get(dependency.sourceId) ?? [];
    current.push(dependency);
    adjacency.set(dependency.sourceId, current);
  }

  const visited = new Set<string>([targetId]);
  const queue: Array<{ id: string; path: string[] }> = [{ id: targetId, path: [targetId] }];
  const impactedNodeIds: string[] = [];
  const paths: string[][] = [];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) break;
    for (const dependency of adjacency.get(current.id) ?? []) {
      if (visited.has(dependency.targetId) || !nodeById.has(dependency.targetId)) continue;
      visited.add(dependency.targetId);
      const path = [...current.path, dependency.targetId];
      impactedNodeIds.push(dependency.targetId);
      paths.push(path);
      queue.push({ id: dependency.targetId, path });
    }
  }

  return {
    impactedNodeIds,
    impactedAssetIds: impactedNodeIds.filter((id) => nodeById.get(id)?.nodeType === 'asset'),
    impactedServiceIds: impactedNodeIds.filter((id) => nodeById.get(id)?.nodeType === 'service'),
    paths,
  };
}

export function graphNodes(assets: { id: string; name: string; criticality: 1 | 2 | 3 | 4 | 5 }[], services: { id: string; name: string; criticality: 1 | 2 | 3 | 4 | 5 }[]): GraphNode[] {
  return [
    ...assets.map((asset) => ({ id: asset.id, name: asset.name, nodeType: 'asset' as const, criticality: asset.criticality })),
    ...services.map((service) => ({ id: service.id, name: service.name, nodeType: 'service' as const, criticality: service.criticality })),
  ];
}
