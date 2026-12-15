import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { DidBinding } from './DidBinding.js';
import type { ExecutionRecord } from './ExecutionRecord.js';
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

export namespace AuthorizationIncidence {
  export type PropertyKeys =
    | 'active'
    | 'authzIncidenceId'
    | 'capability'
    | 'constraintScope'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grantedAt'
    | 'principalDid'
    | 'resourceRef'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authzIncidence: $SingleLinkAccessor<ExecutionRecord>;
    readonly authzIncidences: DidBinding.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Active'
     */
    readonly active: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthzIncidenceId'
     */
    readonly authzIncidenceId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Capability'
     */
    readonly capability: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ConstraintScope'
     */
    readonly constraintScope: $PropType['string'] | undefined;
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
     *   display name: 'ExecutionId'
     */
    readonly executionId: $PropType['string'] | undefined;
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
     *   display name: 'GrantedAt'
     */
    readonly grantedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PrincipalDid'
     */
    readonly principalDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ResourceRef'
     */
    readonly resourceRef: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AuthorizationIncidence, AuthorizationIncidence.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuthorizationIncidence.Props = keyof AuthorizationIncidence.Props,
  > = $Osdk.Instance<AuthorizationIncidence, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AuthorizationIncidence.Props = keyof AuthorizationIncidence.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AuthorizationIncidence extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AuthorizationIncidence';
  primaryKeyApiName: 'authzIncidenceId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AuthorizationIncidence.ObjectSet;
    props: AuthorizationIncidence.Props;
    linksType: AuthorizationIncidence.Links;
    strictProps: AuthorizationIncidence.StrictProps;
    requiredProps: 'authzIncidenceId';
    apiName: 'AuthorizationIncidence';
    description: 'A constrained principal-capability-resource incidence that grants a principal a specific capability over a resource within a defined scope.';
    displayName: 'Authorization Incidence';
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
      authzIncidence: $ObjectMetadata.Link<ExecutionRecord, false>;
      authzIncidences: $ObjectMetadata.Link<DidBinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'authzIncidenceId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Active'
       */
      active: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthzIncidenceId'
       */
      authzIncidenceId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Capability'
       */
      capability: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConstraintScope'
       */
      constraintScope: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutionId'
       */
      executionId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GrantedAt'
       */
      grantedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PrincipalDid'
       */
      principalDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ResourceRef'
       */
      resourceRef: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AuthorizationIncidence';
    status: 'ACTIVE';
    titleProperty: 'authzIncidenceId';
    type: 'object';
    visibility: undefined;
  };
}

export const AuthorizationIncidence = {
  type: 'object',
  apiName: 'AuthorizationIncidence',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'authzIncidenceId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AuthorizationIncidence',
  },
} satisfies AuthorizationIncidence & { internalDoNotUseMetadata: { rid: string } } as AuthorizationIncidence;
