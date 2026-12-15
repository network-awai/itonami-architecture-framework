export const REPO_FULL_NAME = "network-awai/itonami-architecture-framework" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-itonami-architecture-framework-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.itonamiarchitectureframework" as const;
export const ONTOLOGY_API_NAME = "networkAwaiItonamiArchitectureFramework" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Architecture Framework Ontology" as const;
export const ONTOLOGY_SUMMARY = "An incidence-first, data-centric architecture ontology that models individuals as bisimulation quotients of incidence closures, with explicit DID-binding, authentication, authorization, and execution" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-architecture-framework-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "Incidence": "incidenceId",
  "Individual": "individualSignature",
  "DidBinding": "didBindingId",
  "AuthenticationOccurrence": "authOccurrenceId",
  "AuthorizationIncidence": "authzIncidenceId",
  "ExecutionRecord": "executionId"
} as const;
export const ACTION_BINDINGS = {
  "compute-individual-signature": {
    "objectType": "Individual",
    "primaryKey": "individualSignature"
  },
  "revoke-did-binding": {
    "objectType": "DidBinding",
    "primaryKey": "didBindingId"
  },
  "verify-auth-occurrence": {
    "objectType": "AuthenticationOccurrence",
    "primaryKey": "authOccurrenceId"
  },
  "deactivate-authorization": {
    "objectType": "AuthorizationIncidence",
    "primaryKey": "authzIncidenceId"
  },
  "admit-execution": {
    "objectType": "ExecutionRecord",
    "primaryKey": "executionId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
