# Assumptions and Limitations

- Organization, assets, services, relationships, incidents, and scenarios are fictional.
- The scoring weights, thresholds, and dependency reach normalization are initial prototype assumptions.
- A service is considered impacted when it is reachable through downstream dependency edges; the model does not estimate recovery time, financial loss, or personnel safety.
- Aggregate criticality is a prioritization signal, not a probability or business-loss estimate.
- The graph assumes relationship direction is accurately maintained by the operator.
- JSON persistence is suitable for a single-user local demonstration, not concurrent production use.
- Vercel public demo mode is intentionally read-only and generates the deterministic seed in memory when the local JSON snapshot is unavailable; it is not durable cloud persistence.
- The local login gate is not production authentication.
- Audit hashing detects partial tampering but cannot stop a privileged database administrator from rewriting the complete chain.
- Report export is print-friendly HTML and CSV; reliable PDF generation is intentionally not claimed.
- No real-time telemetry or threat-intelligence feed is available.
