# Data Model

The JSON snapshot mirrors a normalized relational model:

- `Asset`: identity, type, zone, owner, criticality, exposure, vulnerability severity, status, timestamps.
- `Service`: mission-facing service with criticality and status.
- `Dependency`: directed relationship `sourceId → targetId`, type, criticality, description.
- `RiskAssessment`: immutable input/output record with model version and timestamp.
- `Scenario`: hypothetical target, type, severity, description, and duration assumption.
- `SimulationRun`: impacted nodes, assets, services, paths, aggregate criticality, assumptions, and recommendations.
- `Recommendation`: linked finding and asset, priority breakdown, mitigation, owner, status, timestamps.
- `Incident`: reserved structure for the next slice.
- `AuditEvent`: event data, previous hash, and current SHA-256 hash.

Stable IDs and explicit references prevent duplicate counting. Archive status is used instead of deleting assets. A future SQLite/Prisma schema can map these arrays to foreign-key tables without changing business rules.
