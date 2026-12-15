import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DidBinding } from './DidBinding.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace AuthenticationOccurrence {
  export type PropertyKeys =
    | 'authOccurrenceId'
    | 'challengeNonce'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'occurredAt'
    | 'principalDid'
    | 'proofSignature'
    | 'succeeded'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authOccurrences: DidBinding.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthOccurrenceId'
     */
    readonly authOccurrenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChallengeNonce'
     */
    readonly challengeNonce: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrincipalDid'
     */
    readonly principalDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProofSignature'
     */
    readonly proofSignature: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Succeeded'
     */
    readonly succeeded: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<AuthenticationOccurrence, AuthenticationOccurrence.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuthenticationOccurrence.Props = keyof AuthenticationOccurrence.Props,
  > = $Osdk.Instance<AuthenticationOccurrence, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuthenticationOccurrence.Props = keyof AuthenticationOccurrence.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuthenticationOccurrence extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuthenticationOccurrence';
  primaryKeyApiName: 'authOccurrenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuthenticationOccurrence.ObjectSet;
    props: AuthenticationOccurrence.Props;
    linksType: AuthenticationOccurrence.Links;
    strictProps: AuthenticationOccurrence.StrictProps;
    requiredProps: 'authOccurrenceId';
    apiName: 'AuthenticationOccurrence';
    description: 'A challenge-proof occurrence that authenticates a principal against a DID binding; authentication is an event, not a persistent credential.';
    displayName: 'Authentication Occurrence';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authOccurrences: $ObjectMetadata.Link<DidBinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'authOccurrenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthOccurrenceId'
       */
      authOccurrenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChallengeNonce'
       */
      challengeNonce: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrincipalDid'
       */
      principalDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProofSignature'
       */
      proofSignature: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Succeeded'
       */
      succeeded: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.AuthenticationOccurrence';
    status: 'ACTIVE';
    titleProperty: 'authOccurrenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuthenticationOccurrence = {
  type: 'object',
  apiName: 'AuthenticationOccurrence',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'authOccurrenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuthenticationOccurrence',
  },
} satisfies AuthenticationOccurrence & { internalDoNotUseMetadata: { rid: string } } as AuthenticationOccurrence;
