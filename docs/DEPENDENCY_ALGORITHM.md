# Dependency Algorithm

## Direction

`sourceId → targetId` means the target depends on the source. Example: `Identity Server → Application Server Core` means the application depends on identity. Downstream traversal follows outgoing edges.

## Reach

1. Build a node map containing assets and services.
2. Traverse outgoing relationships from the target asset using breadth-first search.
3. Keep a visited set so cycles terminate and a node is counted once.
4. Sum criticality only for unique downstream assets; services are traversed but not included in asset criticality reach.
5. Normalize to `MIN(5, 1 + FLOOR(total / 5))`.

## Impact simulation

The same BFS returns unique impacted nodes, impacted asset IDs, impacted service IDs, and the shortest discovered dependency path for each node. Aggregate criticality sums the criticality of impacted assets and services once each. The graph is never mutated and no production status is changed.

The seeded Identity Service Disruption reaches five downstream assets, two services, and seven paths. The result is stable because dependencies are processed in sorted ID order and traversal uses a FIFO queue.
