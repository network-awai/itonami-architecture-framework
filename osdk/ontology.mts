import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objIndividual = defineObject({
  apiName: "Individual",
  displayName: "Individual",
  pluralDisplayName: "Individuals",
  description: "A bisimulation quotient of the incidence closure, scope, and immutable basis; the canonical identity construct in EAF.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    signatureDigest: str(),
    scopeLabel: str(),
    immutableBasisHash: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthenticationOccurrence = defineObject({
  apiName: "AuthenticationOccurrence",
  displayName: "Authentication Occurrence",
  pluralDisplayName: "Authentication Occurrences",
  description: "A challenge-proof occurrence binding an individual to an authentication event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    challengeNonce: str(),
    proofDigest: str(),
    occurredAt: ts(),
    verified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuthorizationIncidence = defineObject({
  apiName: "AuthorizationIncidence",
  displayName: "Authorization Incidence",
  pluralDisplayName: "Authorization Incidences",
  description: "A constrained principal-capability-resource incidence governing access decisions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    principalRef: str(),
    capabilityLabel: str(),
    resourceRef: str(),
    grantedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDidBinding = defineObject({
  apiName: "DidBinding",
  displayName: "DID Binding",
  pluralDisplayName: "DID Bindings",
  description: "An identifier binding record linking a DID to an individual; the DID is not the individual.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    bindingDigest: str(),
    boundAt: ts(),
    revoked: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objExecutionRecord = defineObject({
  apiName: "ExecutionRecord",
  displayName: "Execution Record",
  pluralDisplayName: "Execution Records",
  description: "A record binding authentication, authorization, and incidence facts to an artifact, policy, input, and receipts.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactRef: str(),
    policyDigest: str(),
    inputDigest: str(),
    receiptDigest: str(),
    executedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIncidence = defineObject({
  apiName: "Incidence",
  displayName: "Incidence",
  pluralDisplayName: "Incidences",
  description: "A fundamental edge in the incidence graph connecting two nodes with role, sign, and multiplicity constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceNode: str(),
    targetNode: str(),
    roleLabel: str(),
    signValue: int(),
    multiplicity: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIndividualHasDidBinding = defineLink({
  apiName: "individualHasDidBinding",
  one: {
    object: objIndividual,
    metadata: {
      apiName: "didBindings",
      displayName: "didBindings",
      pluralDisplayName: "didBindings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDidBinding,
    metadata: {
      apiName: "boundIndividual",
      displayName: "boundIndividual",
      pluralDisplayName: "boundIndividual",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDidBindingAuthenticates = defineLink({
  apiName: "didBindingAuthenticates",
  one: {
    object: objDidBinding,
    metadata: {
      apiName: "authenticationOccurrences",
      displayName: "authenticationOccurrences",
      pluralDisplayName: "authenticationOccurrences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuthenticationOccurrence,
    metadata: {
      apiName: "authenticatingBinding",
      displayName: "authenticatingBinding",
      pluralDisplayName: "authenticatingBinding",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorizationIncidenceGrantsTo = defineLink({
  apiName: "authorizationIncidenceGrantsTo",
  one: {
    object: objAuthorizationIncidence,
    metadata: {
      apiName: "grantedIndividuals",
      displayName: "grantedIndividuals",
      pluralDisplayName: "grantedIndividuals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndividual,
    metadata: {
      apiName: "grantingIncidence",
      displayName: "grantingIncidence",
      pluralDisplayName: "grantingIncidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutionRecordBindsIncidence = defineLink({
  apiName: "executionRecordBindsIncidence",
  one: {
    object: objExecutionRecord,
    metadata: {
      apiName: "boundIncidences",
      displayName: "boundIncidences",
      pluralDisplayName: "boundIncidences",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIncidence,
    metadata: {
      apiName: "bindingExecution",
      displayName: "bindingExecution",
      pluralDisplayName: "bindingExecution",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIncidencePartitionsInto = defineLink({
  apiName: "incidencePartitionsInto",
  one: {
    object: objIncidence,
    metadata: {
      apiName: "partitionedIndividuals",
      displayName: "partitionedIndividuals",
      pluralDisplayName: "partitionedIndividuals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndividual,
    metadata: {
      apiName: "partitioningIncidence",
      displayName: "partitioningIncidence",
      pluralDisplayName: "partitioningIncidence",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiArchitectureFrameworkToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiArchitectureFrameworkGovernedRecords",
      displayName: "itonamiArchitectureFrameworkGovernedRecords",
      pluralDisplayName: "itonamiArchitectureFrameworkGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndividual,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiArchitectureFrameworkToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiArchitectureFrameworkDomainItems",
      displayName: "itonamiArchitectureFrameworkDomainItems",
      pluralDisplayName: "itonamiArchitectureFrameworkDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndividual,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionAdmitExecution = defineCreateObjectAction({
  objectType: objExecutionRecord,
  apiName: "admit-execution",
  displayName: "Admit Execution",
  description: "Applies fail-closed admission rules to bind authentication, authorization, and incidence facts to an execution record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactRef: reqStr(),
    policyDigest: reqStr(),
    inputDigest: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionComputeIndividualSignature = defineCreateObjectAction({
  objectType: objIndividual,
  apiName: "compute-individual-signature",
  displayName: "Compute Individual Signature",
  description: "Computes a deterministic signature digest for an individual independent of raw incidence IDs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    signatureDigest: reqStr(),
    scopeLabel: reqStr(),
    immutableBasisHash: reqStr(),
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
  description: "Deactivates an active authorization incidence, revoking the principal-capability-resource grant.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    principalRef: reqStr(),
    capabilityLabel: reqStr(),
    resourceRef: reqStr(),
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
  description: "Revokes an existing DID binding, marking it as no longer active.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    bindingDigest: reqStr(),
    boundAt: reqTs(),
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
  description: "Verifies the challenge-proof pair for an authentication occurrence and updates the verified flag.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    challengeNonce: reqStr(),
    proofDigest: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
