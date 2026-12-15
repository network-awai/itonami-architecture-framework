import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeIndividualSignature {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    closureDepth: {
      displayName: 'ClosureDepth';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    didBindingId: {
      displayName: 'DidBindingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    immutableBasisHash: {
      displayName: 'ImmutableBasisHash';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    incidenceId: {
      displayName: 'IncidenceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    individualSignature: {
      displayName: 'IndividualSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    partitionRefinementCount: {
      displayName: 'PartitionRefinementCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scopeBoundary: {
      displayName: 'ScopeBoundary';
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
   * Recompute the deterministic bisimulation signature for an individual from its incidence closure, scope, and immutable basis.
   */
  export interface Params {
    readonly closureDepth: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didBindingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutableBasisHash: ActionParam.PrimitiveType<'string'>;

    readonly incidenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly individualSignature: ActionParam.PrimitiveType<'string'>;

    readonly partitionRefinementCount: ActionParam.PrimitiveType<'integer'>;

    readonly scopeBoundary?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recompute the deterministic bisimulation signature for an individual from its incidence closure, scope, and immutable basis.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeIndividualSignature.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeIndividualSignature.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recompute the deterministic bisimulation signature for an individual from its incidence closure, scope, and immutable basis.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} closureDepth
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [didBindingId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} immutableBasisHash
 * @param {ActionParam.PrimitiveType<"string">} [incidenceId]
 * @param {ActionParam.PrimitiveType<"string">} individualSignature
 * @param {ActionParam.PrimitiveType<"integer">} partitionRefinementCount
 * @param {ActionParam.PrimitiveType<"string">} [scopeBoundary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeIndividualSignature extends ActionDefinition<computeIndividualSignature.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeIndividualSignature';
    description: 'Recompute the deterministic bisimulation signature for an individual from its incidence closure, scope, and immutable basis.';
    displayName: 'Compute Individual Signature';
    modifiedEntities: {
      Individual: {
        created: true;
        modified: false;
      };
    };
    parameters: computeIndividualSignature.ParamsDefinition;
    rid: 'ri.action.compute-individual-signature';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-individual-signature';

    signatures: computeIndividualSignature.Signatures;
  };
  apiName: 'computeIndividualSignature';
  type: 'action';
  unsanitizedApiName: 'compute-individual-signature';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeIndividualSignature: computeIndividualSignature = {
  apiName: 'computeIndividualSignature',
  type: 'action',
  unsanitizedApiName: 'compute-individual-signature',
  osdkMetadata: $osdkMetadata,
};
