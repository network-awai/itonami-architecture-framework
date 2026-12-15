import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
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

export namespace ExecutionRecord {
  export type PropertyKeys =
    | 'admitted'
    | 'artifactRef'
    | 'createdAt'
    | 'egressPermitted'
    | 'executedAt'
    | 'executionId'
    | 'executionMode'
    | 'governanceStatus'
    | 'inputHash'
    | 'policyRef'
    | 'receiptHash'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly executions: AuthorizationIncidence.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Admitted'
     */
    readonly admitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ArtifactRef'
     */
    readonly artifactRef: $PropType['string'] | undefined;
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
     *   display name: 'ExecutedAt'
     */
    readonly executedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionId'
     */
    readonly executionId: $PropType['string'];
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
     *   display name: 'InputHash'
     */
    readonly inputHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PolicyRef'
     */
    readonly policyRef: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReceiptHash'
     */
    readonly receiptHash: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ExecutionRecord, ExecutionRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExecutionRecord.Props = keyof ExecutionRecord.Props,
  > = $Osdk.Instance<ExecutionRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ExecutionRecord.Props = keyof ExecutionRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ExecutionRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ExecutionRecord';
  primaryKeyApiName: 'executionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ExecutionRecord.ObjectSet;
    props: ExecutionRecord.Props;
    linksType: ExecutionRecord.Links;
    strictProps: ExecutionRecord.StrictProps;
    requiredProps: 'executionId';
    apiName: 'ExecutionRecord';
    description: 'An execution that binds authentication, authorization, artifact, policy, input, and receipts into a single auditable occurrence; fail-closed admission rules apply.';
    displayName: 'Execution Record';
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
      executions: $ObjectMetadata.Link<AuthorizationIncidence, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'executionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Admitted'
       */
      admitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ArtifactRef'
       */
      artifactRef: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExecutedAt'
       */
      executedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionId'
       */
      executionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'InputHash'
       */
      inputHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PolicyRef'
       */
      policyRef: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReceiptHash'
       */
      receiptHash: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ExecutionRecord';
    status: 'ACTIVE';
    titleProperty: 'executionId';
    type: 'object';
    visibility: undefined;
  };
}

export const ExecutionRecord = {
  type: 'object',
  apiName: 'ExecutionRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'executionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ExecutionRecord',
  },
} satisfies ExecutionRecord & { internalDoNotUseMetadata: { rid: string } } as ExecutionRecord;
