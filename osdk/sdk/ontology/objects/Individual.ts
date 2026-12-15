import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Incidence } from './Incidence.js';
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

export namespace Individual {
  export type PropertyKeys =
    | 'closureDepth'
    | 'createdAt'
    | 'didBindingId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'immutableBasisHash'
    | 'incidenceId'
    | 'individualSignature'
    | 'partitionRefinementCount'
    | 'scopeBoundary'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly individual: $SingleLinkAccessor<Incidence>;
    readonly individualRef2: $SingleLinkAccessor<DidBinding>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ClosureDepth'
     */
    readonly closureDepth: $PropType['integer'] | undefined;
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
    readonly didBindingId: $PropType['string'] | undefined;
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
     *   display name: 'ImmutableBasisHash'
     */
    readonly immutableBasisHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncidenceId'
     */
    readonly incidenceId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IndividualSignature'
     */
    readonly individualSignature: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PartitionRefinementCount'
     */
    readonly partitionRefinementCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScopeBoundary'
     */
    readonly scopeBoundary: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<Individual, Individual.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Individual.Props = keyof Individual.Props,
  > = $Osdk.Instance<Individual, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof Individual.Props = keyof Individual.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface Individual extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'Individual';
  primaryKeyApiName: 'individualSignature';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: Individual.ObjectSet;
    props: Individual.Props;
    linksType: Individual.Links;
    strictProps: Individual.StrictProps;
    requiredProps: 'individualSignature';
    apiName: 'Individual';
    description: 'A bisimulation quotient of the incidence closure, scope, and immutable basis; the canonical identity unit independent of raw incidence IDs.';
    displayName: 'Individual';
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
      individual: $ObjectMetadata.Link<Incidence, false>;
      individualRef2: $ObjectMetadata.Link<DidBinding, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'individualSignature';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ClosureDepth'
       */
      closureDepth: $PropertyDef<'integer', 'nullable', 'single'>;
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
      didBindingId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ImmutableBasisHash'
       */
      immutableBasisHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncidenceId'
       */
      incidenceId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IndividualSignature'
       */
      individualSignature: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PartitionRefinementCount'
       */
      partitionRefinementCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScopeBoundary'
       */
      scopeBoundary: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.Individual';
    status: 'ACTIVE';
    titleProperty: 'individualSignature';
    type: 'object';
    visibility: undefined;
  };
}

export const Individual = {
  type: 'object',
  apiName: 'Individual',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'individualSignature',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.Individual',
  },
} satisfies Individual & { internalDoNotUseMetadata: { rid: string } } as Individual;
