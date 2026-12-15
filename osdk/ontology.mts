import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for network-awai/itonami-architecture-framework under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIncidence = defineObject({
  apiName: "Incidence",
  displayName: "Incidence",
  pluralDisplayName: "Incidences",
  description: "A single structural relation between two nodes within the canonical incidence graph, carrying boundary, role, sign, and multiplicity metadata.",
  primaryKeyPropertyApiName: "incidenceId",
  titlePropertyApiName: "incidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    incidenceId: str(),
    sourceNodeId: str(),
    targetNodeId: str(),
    role: str(),
    sign: str(),
    multiplicity: str(),
    boundaryScope: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIndividual = defineObject({
  apiName: "Individual",
  displayName: "Individual",
  pluralDisplayName: "Individuals",
  description: "A bisimulation quotient of the incidence closure, scope, and immutable basis; the canonical identity unit independent of raw incidence IDs.",
  primaryKeyPropertyApiName: "individualSignature",
  titlePropertyApiName: "individualSignature",
  implementsInterfaces: interfaceMapping,
  properties: {
    individualSignature: str(),
    closureDepth: int(),
    partitionRefinementCount: int(),
    immutableBasisHash: str(),
    scopeBoundary: str(),
    incidenceId: str(),
    didBindingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidBinding = defineObject({
  apiName: "DidBinding",
  displayName: "DID Binding",
  pluralDisplayName: "DID Bindings",
  description: "An identifier binding that associates a Decentralized Identifier (DID) with an individual; the DID locates the binding, not the individual itself.",
  primaryKeyPropertyApiName: "didBindingId",
  titlePropertyApiName: "didBindingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    didBindingId: str(),
    didValue: str(),
    bindingStatus: str(),
    bindingTimestamp: ts(),
    verified: bool(),
    authOccurrenceId: str(),
    authzIncidenceId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthenticationOccurrence = defineObject({
  apiName: "AuthenticationOccurrence",
  displayName: "Authentication Occurrence",
  pluralDisplayName: "Authentication Occurrences",
  description: "A challenge-proof occurrence that authenticates a principal against a DID binding; authentication is an event, not a persistent credential.",
  primaryKeyPropertyApiName: "authOccurrenceId",
  titlePropertyApiName: "authOccurrenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authOccurrenceId: str(),
    challengeNonce: str(),
    proofSignature: str(),
    principalDid: str(),
    occurredAt: ts(),
    succeeded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorizationIncidence = defineObject({
  apiName: "AuthorizationIncidence",
  displayName: "Authorization Incidence",
  pluralDisplayName: "Authorization Incidences",
  description: "A constrained principal-capability-resource incidence that grants a principal a specific capability over a resource within a defined scope.",
  primaryKeyPropertyApiName: "authzIncidenceId",
  titlePropertyApiName: "authzIncidenceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    authzIncidenceId: str(),
    principalDid: str(),
    capability: str(),
    resourceRef: str(),
    constraintScope: str(),
    grantedAt: ts(),
    active: bool(),
    executionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionRecord = defineObject({
  apiName: "ExecutionRecord",
  displayName: "Execution Record",
  pluralDisplayName: "Execution Records",
  description: "An execution that binds authentication, authorization, artifact, policy, input, and receipts into a single auditable occurrence; fail-closed admission rules apply.",
  primaryKeyPropertyApiName: "executionId",
  titlePropertyApiName: "executionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    executionId: str(),
    artifactRef: str(),
    policyRef: str(),
    inputHash: str(),
    receiptHash: str(),
    admitted: bool(),
    executedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIncidenceBelongsToIndividual = defineLink({
  apiName: "incidenceBelongsToIndividual",
  one: {
    object: objIncidence,
    metadata: {
      apiName: "incidences",
      displayName: "incidences",
      pluralDisplayName: "incidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndividual,
    metadata: {
      apiName: "individual",
      displayName: "individual",
      pluralDisplayName: "individual",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "incidenceId",
});

export const linkDidBindingForIndividual = defineLink({
  apiName: "didBindingForIndividual",
  one: {
    object: objDidBinding,
    metadata: {
      apiName: "didBindings",
      displayName: "didBindings",
      pluralDisplayName: "didBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndividual,
    metadata: {
      apiName: "individualRef2",
      displayName: "individualRef2",
      pluralDisplayName: "individualRef2",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "didBindingId",
});

export const linkAuthOccurrenceForDidBinding = defineLink({
  apiName: "authOccurrenceForDidBinding",
  one: {
    object: objAuthenticationOccurrence,
    metadata: {
      apiName: "authOccurrences",
      displayName: "authOccurrences",
      pluralDisplayName: "authOccurrences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidBinding,
    metadata: {
      apiName: "didBinding",
      displayName: "didBinding",
      pluralDisplayName: "didBinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authOccurrenceId",
});

export const linkAuthzIncidenceForPrincipal = defineLink({
  apiName: "authzIncidenceForPrincipal",
  one: {
    object: objAuthorizationIncidence,
    metadata: {
      apiName: "authzIncidences",
      displayName: "authzIncidences",
      pluralDisplayName: "authzIncidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidBinding,
    metadata: {
      apiName: "didBindingRef4",
      displayName: "didBindingRef4",
      pluralDisplayName: "didBindingRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "authzIncidenceId",
});

export const linkExecutionBindsAuthzIncidence = defineLink({
  apiName: "executionBindsAuthzIncidence",
  one: {
    object: objExecutionRecord,
    metadata: {
      apiName: "executions",
      displayName: "executions",
      pluralDisplayName: "executions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthorizationIncidence,
    metadata: {
      apiName: "authzIncidence",
      displayName: "authzIncidence",
      pluralDisplayName: "authzIncidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "executionId",
});

export const actionComputeIndividualSignature = defineCreateObjectAction({
  objectType: objIndividual,
  apiName: "compute-individual-signature",
  displayName: "Compute Individual Signature",
  description: "Recompute the deterministic bisimulation signature for an individual from its incidence closure, scope, and immutable basis.",
  status: "active",
  parameterConfiguration: {
    individualSignature: reqStr(),
    closureDepth: reqInt(),
    partitionRefinementCount: reqInt(),
    immutableBasisHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeDidBinding = defineCreateObjectAction({
  objectType: objDidBinding,
  apiName: "revoke-did-binding",
  displayName: "Revoke DID Binding",
  description: "Set the binding status to revoked, invalidating the DID-to-individual association.",
  status: "active",
  parameterConfiguration: {
    didBindingId: reqStr(),
    didValue: reqStr(),
    bindingStatus: reqStr(),
    bindingTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAuthOccurrence = defineCreateObjectAction({
  objectType: objAuthenticationOccurrence,
  apiName: "verify-auth-occurrence",
  displayName: "Verify Authentication Occurrence",
  description: "Cryptographically verify the challenge-proof signature of an authentication occurrence and update the succeeded flag.",
  status: "active",
  parameterConfiguration: {
    authOccurrenceId: reqStr(),
    challengeNonce: reqStr(),
    proofSignature: reqStr(),
    principalDid: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateAuthorization = defineCreateObjectAction({
  objectType: objAuthorizationIncidence,
  apiName: "deactivate-authorization",
  displayName: "Deactivate Authorization",
  description: "Set the active flag to false, revoking the principal-capability-resource grant.",
  status: "active",
  parameterConfiguration: {
    authzIncidenceId: reqStr(),
    principalDid: reqStr(),
    capability: reqStr(),
    resourceRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdmitExecution = defineCreateObjectAction({
  objectType: objExecutionRecord,
  apiName: "admit-execution",
  displayName: "Admit Execution",
  description: "Evaluate fail-closed admission rules against an execution record and set the admitted flag accordingly.",
  status: "active",
  parameterConfiguration: {
    executionId: reqStr(),
    artifactRef: reqStr(),
    policyRef: reqStr(),
    inputHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
