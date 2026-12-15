import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace admitExecution {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    admitted: {
      displayName: 'Admitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    artifactRef: {
      displayName: 'ArtifactRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executedAt: {
      displayName: 'ExecutedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    executionId: {
      displayName: 'ExecutionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inputHash: {
      displayName: 'InputHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    policyRef: {
      displayName: 'PolicyRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receiptHash: {
      displayName: 'ReceiptHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Evaluate fail-closed admission rules against an execution record and set the admitted flag accordingly.
   */
  export interface Params {
    readonly admitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly artifactRef: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inputHash: ActionParam.PrimitiveType<'string'>;

    readonly policyRef: ActionParam.PrimitiveType<'string'>;

    readonly receiptHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate fail-closed admission rules against an execution record and set the admitted flag accordingly.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: admitExecution.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<admitExecution.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate fail-closed admission rules against an execution record and set the admitted flag accordingly.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [admitted]
 * @param {ActionParam.PrimitiveType<"string">} artifactRef
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [executedAt]
 * @param {ActionParam.PrimitiveType<"string">} executionId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} inputHash
 * @param {ActionParam.PrimitiveType<"string">} policyRef
 * @param {ActionParam.PrimitiveType<"string">} [receiptHash]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface admitExecution extends ActionDefinition<admitExecution.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'admitExecution';
    description: 'Evaluate fail-closed admission rules against an execution record and set the admitted flag accordingly.';
    displayName: 'Admit Execution';
    modifiedEntities: {
      ExecutionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: admitExecution.ParamsDefinition;
    rid: 'ri.action.admit-execution';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'admit-execution';

    signatures: admitExecution.Signatures;
  };
  apiName: 'admitExecution';
  type: 'action';
  unsanitizedApiName: 'admit-execution';
  osdkMetadata: typeof $osdkMetadata;
}

export const admitExecution: admitExecution = {
  apiName: 'admitExecution',
  type: 'action',
  unsanitizedApiName: 'admit-execution',
  osdkMetadata: $osdkMetadata,
};
