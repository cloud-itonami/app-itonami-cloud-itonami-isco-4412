import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDeliveryOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    entityId: {
      displayName: 'EntityId';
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
    governorApprovalRef: {
      displayName: 'GovernorApprovalRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outcomeStatus: {
      displayName: 'OutcomeStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofOfDeliverySignature: {
      displayName: 'ProofOfDeliverySignature';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordId: {
      displayName: 'RecordId';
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
   * Creates an immutable audit-ledger entry documenting the result of a delivery attempt.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApprovalRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly outcomeStatus: ActionParam.PrimitiveType<'string'>;

    readonly proofOfDeliverySignature: ActionParam.PrimitiveType<'string'>;

    readonly recordId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates an immutable audit-ledger entry documenting the result of a delivery attempt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDeliveryOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDeliveryOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates an immutable audit-ledger entry documenting the result of a delivery attempt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [governorApprovalRef]
 * @param {ActionParam.PrimitiveType<"string">} outcomeStatus
 * @param {ActionParam.PrimitiveType<"string">} proofOfDeliverySignature
 * @param {ActionParam.PrimitiveType<"string">} recordId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDeliveryOutcome extends ActionDefinition<recordDeliveryOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDeliveryOutcome';
    description: 'Creates an immutable audit-ledger entry documenting the result of a delivery attempt.';
    displayName: 'Record Delivery Outcome';
    modifiedEntities: {
      DeliveryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDeliveryOutcome.ParamsDefinition;
    rid: 'ri.action.record-delivery-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-delivery-outcome';

    signatures: recordDeliveryOutcome.Signatures;
  };
  apiName: 'recordDeliveryOutcome';
  type: 'action';
  unsanitizedApiName: 'record-delivery-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDeliveryOutcome: recordDeliveryOutcome = {
  apiName: 'recordDeliveryOutcome',
  type: 'action',
  unsanitizedApiName: 'record-delivery-outcome',
  osdkMetadata: $osdkMetadata,
};
