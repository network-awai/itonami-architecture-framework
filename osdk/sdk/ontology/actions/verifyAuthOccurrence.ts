import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyAuthOccurrence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authOccurrenceId: {
      displayName: 'AuthOccurrenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    challengeNonce: {
      displayName: 'ChallengeNonce';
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
    occurredAt: {
      displayName: 'OccurredAt';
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
    proofSignature: {
      displayName: 'ProofSignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    succeeded: {
      displayName: 'Succeeded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Cryptographically verify the challenge-proof signature of an authentication occurrence and update the succeeded flag.
   */
  export interface Params {
    readonly authOccurrenceId: ActionParam.PrimitiveType<'string'>;

    readonly challengeNonce: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly occurredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly principalDid: ActionParam.PrimitiveType<'string'>;

    readonly proofSignature: ActionParam.PrimitiveType<'string'>;

    readonly succeeded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cryptographically verify the challenge-proof signature of an authentication occurrence and update the succeeded flag.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyAuthOccurrence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyAuthOccurrence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cryptographically verify the challenge-proof signature of an authentication occurrence and update the succeeded flag.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authOccurrenceId
 * @param {ActionParam.PrimitiveType<"string">} challengeNonce
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [occurredAt]
 * @param {ActionParam.PrimitiveType<"string">} principalDid
 * @param {ActionParam.PrimitiveType<"string">} proofSignature
 * @param {ActionParam.PrimitiveType<"boolean">} [succeeded]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyAuthOccurrence extends ActionDefinition<verifyAuthOccurrence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyAuthOccurrence';
    description: 'Cryptographically verify the challenge-proof signature of an authentication occurrence and update the succeeded flag.';
    displayName: 'Verify Authentication Occurrence';
    modifiedEntities: {
      AuthenticationOccurrence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyAuthOccurrence.ParamsDefinition;
    rid: 'ri.action.verify-auth-occurrence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-auth-occurrence';

    signatures: verifyAuthOccurrence.Signatures;
  };
  apiName: 'verifyAuthOccurrence';
  type: 'action';
  unsanitizedApiName: 'verify-auth-occurrence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyAuthOccurrence: verifyAuthOccurrence = {
  apiName: 'verifyAuthOccurrence',
  type: 'action',
  unsanitizedApiName: 'verify-auth-occurrence',
  osdkMetadata: $osdkMetadata,
};
