import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeDidBinding {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authOccurrenceId: {
      displayName: 'AuthOccurrenceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    authzIncidenceId: {
      displayName: 'AuthzIncidenceId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bindingStatus: {
      displayName: 'BindingStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    bindingTimestamp: {
      displayName: 'BindingTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
      nullable: false;
      type: 'string';
    };
    didValue: {
      displayName: 'DidValue';
      multiplicity: false;
      nullable: false;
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
    verified: {
      displayName: 'Verified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Set the binding status to revoked, invalidating the DID-to-individual association.
   */
  export interface Params {
    readonly authOccurrenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly authzIncidenceId?: ActionParam.PrimitiveType<'string'> | null;

    readonly bindingStatus: ActionParam.PrimitiveType<'string'>;

    readonly bindingTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didBindingId: ActionParam.PrimitiveType<'string'>;

    readonly didValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verified?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set the binding status to revoked, invalidating the DID-to-individual association.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeDidBinding.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeDidBinding.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set the binding status to revoked, invalidating the DID-to-individual association.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [authOccurrenceId]
 * @param {ActionParam.PrimitiveType<"string">} [authzIncidenceId]
 * @param {ActionParam.PrimitiveType<"string">} bindingStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} bindingTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didBindingId
 * @param {ActionParam.PrimitiveType<"string">} didValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verified]
 */
export interface revokeDidBinding extends ActionDefinition<revokeDidBinding.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeDidBinding';
    description: 'Set the binding status to revoked, invalidating the DID-to-individual association.';
    displayName: 'Revoke DID Binding';
    modifiedEntities: {
      DidBinding: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeDidBinding.ParamsDefinition;
    rid: 'ri.action.revoke-did-binding';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-did-binding';

    signatures: revokeDidBinding.Signatures;
  };
  apiName: 'revokeDidBinding';
  type: 'action';
  unsanitizedApiName: 'revoke-did-binding';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeDidBinding: revokeDidBinding = {
  apiName: 'revokeDidBinding',
  type: 'action',
  unsanitizedApiName: 'revoke-did-binding',
  osdkMetadata: $osdkMetadata,
};
