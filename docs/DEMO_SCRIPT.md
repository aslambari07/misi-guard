# Demo Script

## 0. Public product overview (30 seconds)

Open `/` without logging in. Use the hero and capability sections to introduce
the product chain: asset → dependency → risk → simulation → decision. Point out
that the numbers and examples are read from the synthetic snapshot and that the
dependency visual is not live telemetry. Select **Explore Demo** to continue to
the actual application entry point.

## 1. Enter the synthetic environment (30 seconds)

Open `/login` and select **Masuk ke demo environment**. This creates a local
HTTP-only demo session; it is not an identity-provider login. The app is not
connected to operational or military infrastructure.

Open `/dashboard`. State: “Ini environment sintetis, bukan live military infrastructure. MISI-GUARD menjawab bukan hanya asset mana yang riskan, tetapi apa yang bergantung padanya dan keputusan apa yang harus didahulukan.”

## 2. Show posture (45 seconds)

Point to registered assets, critical assets, high/critical risk, risk distribution, and priority attention. Note that totals are calculated from seeded records.

## 3. Show graph (60 seconds)

Open `/dependency-map`, select Identity Server, and highlight downstream nodes. Explain the direction convention and that the same graph powers the simulator.

## 4. Show explainability (60 seconds)

Open `/risk-intelligence`, choose Operational Database, keep Exposure 5 and Vulnerability 5, and generate an assessment. Walk through `5 × 5 × 4 = 100`, CRITICAL, and the dependency reach explanation. Point out immutable history.

## 5. Run signature simulation (90 seconds)

Open `/impact-simulator`, select “Identity Service Disruption”, execute it, and show five impacted assets, two services, dependency paths, aggregate criticality, assumptions, and recommended actions.

## 6. Make a decision (45 seconds)

Open `/decision-center`, show the priority breakdown, then move one recommendation to “In progress”. Explain that status is a manual operator decision and is audited.

## 7. Prove traceability (30 seconds)

Open `/audit-logs`, show Chain verified and the linked hashes. Close by explaining the threat-model limitation.

## Evidence capture

The automated QA capture covers the required pages at desktop and mobile sizes.
For submission materials, select the following from `artifacts/3d-ui-upgrade/`:

1. `landing-1440x900.png` (public product overview)
2. `desktop-1440x900-dashboard.png`
3. `desktop-1440x900-assets.png`
4. `desktop-1440x900-dependency-map.png`
5. `desktop-1440x900-risk-intelligence.png`
6. `desktop-1440x900-impact-simulator.png`
7. `desktop-1440x900-decision-center.png`
8. `desktop-1440x900-audit-logs.png`

These are test-generated captures, not fabricated or manually altered screenshots.
