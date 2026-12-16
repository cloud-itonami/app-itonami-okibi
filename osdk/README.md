<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-okibi — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-okibi-v1`
- **Display Name**: Okibi Thermal Matching Market
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `okibiThermalMatchingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `okibiThermalMatchingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HeatSource` (PK: `entityId`) — A facility or process emitting waste heat available for capture and redistribution.
- `HeatSink` (PK: `entityId`) — A facility or process requiring thermal energy input, distinct from cooling loads.
- `ThermalMatch` (PK: `entityId`) — A realized pairing of a heat source to a heat sink satisfying both temperature cascade and locality gates.
- `MioVerification` (PK: `entityId`) — A verification event submitted to the Mio backbone (R1) confirming or rejecting a thermal match.
- `UnmatchedDemand` (PK: `entityId`) — A heat demand that could not be satisfied by any available source under current gates.
- `UnmatchedSurplus` (PK: `entityId`) — Waste heat supply that exceeded all matched demand within the locality window.
