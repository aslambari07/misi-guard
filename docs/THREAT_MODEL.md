# Threat Model

## In scope

- Malformed asset, dependency, assessment, simulation, or recommendation payloads.
- Accidental archive or status mutation.
- Partial modification, deletion, or reorder of audit events.
- Duplicate or circular dependency relationships.
- Misinterpretation of synthetic scenarios as real incidents.

## Mitigations

Boundary checks reject malformed inputs. Graph traversal uses visited sets. Historical assessments are append-only. Audit verification detects broken links or hashes. UI copy labels the environment and assumptions at the point of use.

## Out of scope / not claimed

There is no live threat detection, external attacker analysis, network scanner, classified data handling, or strong tamper resistance against an administrator who can rewrite the entire database and recompute every hash. A hash chain is tamper-evident within its stated threat model; it is not an independent immutable ledger.
