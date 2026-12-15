import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateAuthorization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    active: {
      displayName: 'Active';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    authzIncidenceId: {
      displayName: 'AuthzIncidenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    capability: {
      displayName: 'Capability';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    constraintScope: {
      displayName: 'ConstraintScope';
      multiplicity: false;
      nullable: true;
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
    executionId: {
      displayName: 'ExecutionId';
      multiplicity: false;
      nullable: true;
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
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    principalDid: {
      displayName: 'PrincipalDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    resourceRef: {
      displayName: 'ResourceRef';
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
  };

  /**
   * Set the active flag to false, revoking the principal-capability-resource grant.
   */
  export interface Params {
    readonly active?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly authzIncidenceId: ActionParam.PrimitiveType<'string'>;

    readonly capability: ActionParam.PrimitiveType<'string'>;

    readonly constraintScope?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly principalDid: ActionParam.PrimitiveType<'string'>;

    readonly resourceRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Set the active flag to false, revoking the principal-capability-resource grant.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateAuthorization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateAuthorization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Set the active flag to false, revoking the principal-capability-resource grant.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [active]
 * @param {ActionParam.PrimitiveType<"string">} authzIncidenceId
 * @param {ActionParam.PrimitiveType<"string">} capability
 * @param {ActionParam.PrimitiveType<"string">} [constraintScope]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [executionId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantedAt]
 * @param {ActionParam.PrimitiveType<"string">} principalDid
 * @param {ActionParam.PrimitiveType<"string">} resourceRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateAuthorization extends ActionDefinition<deactivateAuthorization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateAuthorization';
    description: 'Set the active flag to false, revoking the principal-capability-resource grant.';
    displayName: 'Deactivate Authorization';
    modifiedEntities: {
      AuthorizationIncidence: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateAuthorization.ParamsDefinition;
    rid: 'ri.action.deactivate-authorization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-authorization';

    signatures: deactivateAuthorization.Signatures;
  };
  apiName: 'deactivateAuthorization';
  type: 'action';
  unsanitizedApiName: 'deactivate-authorization';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateAuthorization: deactivateAuthorization = {
  apiName: 'deactivateAuthorization',
  type: 'action',
  unsanitizedApiName: 'deactivate-authorization',
  osdkMetadata: $osdkMetadata,
};
