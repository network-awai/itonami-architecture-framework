import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Individual } from './Individual.js';
import type { AuthenticationOccurrence } from './AuthenticationOccurrence.js';
import type { AuthorizationIncidence } from './AuthorizationIncidence.js';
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

export namespace DidBinding {
  export type PropertyKeys =
    | 'authOccurrenceId'
    | 'authzIncidenceId'
    | 'bindingStatus'
    | 'bindingTimestamp'
    | 'createdAt'
    | 'didBindingId'
    | 'didValue'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'verified';

  export interface Links {
    readonly didBinding: $SingleLinkAccessor<AuthenticationOccurrence>;
    readonly didBindingRef4: $SingleLinkAccessor<AuthorizationIncidence>;
    readonly didBindings: Individual.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthOccurrenceId'
     */
    readonly authOccurrenceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AuthzIncidenceId'
     */
    readonly authzIncidenceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BindingStatus'
     */
    readonly bindingStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BindingTimestamp'
     */
    readonly bindingTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DidBindingId'
     */
    readonly didBindingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DidValue'
     */
    readonly didValue: $PropType['string'] | undefined;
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
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Verified'
     */
    readonly verified: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<DidBinding, DidBinding.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidBinding.Props = keyof DidBinding.Props,
  > = $Osdk.Instance<DidBinding, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DidBinding.Props = keyof DidBinding.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DidBinding extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DidBinding';
  primaryKeyApiName: 'didBindingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DidBinding.ObjectSet;
    props: DidBinding.Props;
    linksType: DidBinding.Links;
    strictProps: DidBinding.StrictProps;
    requiredProps: 'didBindingId';
    apiName: 'DidBinding';
    description: 'An identifier binding that associates a Decentralized Identifier (DID) with an individual; the DID locates the binding, not the individual itself.';
    displayName: 'DID Binding';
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
      didBinding: $ObjectMetadata.Link<AuthenticationOccurrence, false>;
      didBindingRef4: $ObjectMetadata.Link<AuthorizationIncidence, false>;
      didBindings: $ObjectMetadata.Link<Individual, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'didBindingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthOccurrenceId'
       */
      authOccurrenceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AuthzIncidenceId'
       */
      authzIncidenceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BindingStatus'
       */
      bindingStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BindingTimestamp'
       */
      bindingTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidBindingId'
       */
      didBindingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DidValue'
       */
      didValue: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Verified'
       */
      verified: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.DidBinding';
    status: 'ACTIVE';
    titleProperty: 'didBindingId';
    type: 'object';
    visibility: undefined;
  };
}

export const DidBinding = {
  type: 'object',
  apiName: 'DidBinding',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'didBindingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DidBinding',
  },
} satisfies DidBinding & { internalDoNotUseMetadata: { rid: string } } as DidBinding;
