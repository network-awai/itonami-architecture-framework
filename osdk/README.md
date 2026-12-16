<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/itonami-architecture-framework — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-itonami-architecture-framework-v1`
- **Display Name**: Itonami Architecture Framework Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiArchitectureFrameworkToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiArchitectureFrameworkToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Individual` (PK: `entityId`) — A bisimulation quotient of the incidence closure, scope, and immutable basis; the canonical identity construct in EAF.
- `AuthenticationOccurrence` (PK: `entityId`) — A challenge-proof occurrence binding an individual to an authentication event.
- `AuthorizationIncidence` (PK: `entityId`) — A constrained principal-capability-resource incidence governing access decisions.
- `DidBinding` (PK: `entityId`) — An identifier binding record linking a DID to an individual; the DID is not the individual.
- `ExecutionRecord` (PK: `entityId`) — A record binding authentication, authorization, and incidence facts to an artifact, policy, input, and receipts.
- `Incidence` (PK: `entityId`) — A fundamental edge in the incidence graph connecting two nodes with role, sign, and multiplicity constraints.
