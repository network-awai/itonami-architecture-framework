export const REPO_FULL_NAME = "network-awai/itonami-architecture-framework" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-itonami-architecture-framework-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamiarchitectureframework" as const;
export const ONTOLOGY_API_NAME = "networkAwaiItonamiArchitectureFramework" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Architecture Framework Ontology" as const;
export const ONTOLOGY_SUMMARY = "An incidence-first, data-centric ontology modeling individuals, authentication occurrences, authorization incidences, DID bindings, and execution records within the EAF framework." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiArchitectureFrameworkToRepositoryAnchor",
    "fromObject": "Individual",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiArchitectureFrameworkToCanonicalParent",
    "fromObject": "Individual",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-architecture-framework-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Individual": "entityId",
  "AuthenticationOccurrence": "entityId",
  "AuthorizationIncidence": "entityId",
  "DidBinding": "entityId",
  "ExecutionRecord": "entityId",
  "Incidence": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "admit-execution": {
    "objectType": "ExecutionRecord",
    "primaryKey": "entityId"
  },
  "compute-individual-signature": {
    "objectType": "Individual",
    "primaryKey": "entityId"
  },
  "deactivate-authorization": {
    "objectType": "AuthorizationIncidence",
    "primaryKey": "entityId"
  },
  "revoke-did-binding": {
    "objectType": "DidBinding",
    "primaryKey": "entityId"
  },
  "verify-auth-occurrence": {
    "objectType": "AuthenticationOccurrence",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
