# Risk Methodology

Model version: `MISI-RISK-1.0`.

All inputs are integer values from 1 to 5:

```text
Likelihood = CEILING((Exposure + Vulnerability Severity) / 2)
Impact = CEILING((0.7 × Asset Criticality) + (0.3 × Dependency Reach))
Risk Score = Likelihood × Impact × 4
```

Classification:

- 4–24: LOW
- 25–44: MODERATE
- 45–69: HIGH
- 70–100: CRITICAL

Dependency reach is `MIN(5, 1 + FLOOR(total unique downstream asset criticality / 5))`. If no downstream asset exists, reach is 1. Downstream assets are deduplicated even when multiple graph paths reach the same asset.

Example from the seeded database: Operational Database has Exposure 5, Vulnerability 5, Criticality 5, and Dependency Reach 3. Likelihood = 5; Impact = CEILING(3.5 + .9) = 5; Risk Score = 5 × 5 × 4 = 100; classification = CRITICAL.

This is a transparent prototype model, not a certified military, regulatory, or industry-standard risk methodology. The weights and boundaries are assumptions that must be validated before operational use.
