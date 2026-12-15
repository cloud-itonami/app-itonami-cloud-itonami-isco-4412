import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sortMailItemByRoute {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationAddress: {
      displayName: 'DestinationAddress';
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
    originPostOffice: {
      displayName: 'OriginPostOffice';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    receivedAt: {
      displayName: 'ReceivedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    serviceClass: {
      displayName: 'ServiceClass';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    trackingCode: {
      displayName: 'TrackingCode';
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
    weightGrams: {
      displayName: 'WeightGrams';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Assigns a mail item to a delivery route based on destination address and current robot capacity.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationAddress: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originPostOffice: ActionParam.PrimitiveType<'string'>;

    readonly receivedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly serviceClass?: ActionParam.PrimitiveType<'string'> | null;

    readonly trackingCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly weightGrams?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a mail item to a delivery route based on destination address and current robot capacity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sortMailItemByRoute.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sortMailItemByRoute.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a mail item to a delivery route based on destination address and current robot capacity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationAddress
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originPostOffice
 * @param {ActionParam.PrimitiveType<"timestamp">} [receivedAt]
 * @param {ActionParam.PrimitiveType<"string">} [serviceClass]
 * @param {ActionParam.PrimitiveType<"string">} trackingCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [weightGrams]
 */
export interface sortMailItemByRoute extends ActionDefinition<sortMailItemByRoute.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sortMailItemByRoute';
    description: 'Assigns a mail item to a delivery route based on destination address and current robot capacity.';
    displayName: 'Sort Mail Item by Route';
    modifiedEntities: {
      MailItem: {
        created: true;
        modified: false;
      };
    };
    parameters: sortMailItemByRoute.ParamsDefinition;
    rid: 'ri.action.sort-mail-item-by-route';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sort-mail-item-by-route';

    signatures: sortMailItemByRoute.Signatures;
  };
  apiName: 'sortMailItemByRoute';
  type: 'action';
  unsanitizedApiName: 'sort-mail-item-by-route';
  osdkMetadata: typeof $osdkMetadata;
}

export const sortMailItemByRoute: sortMailItemByRoute = {
  apiName: 'sortMailItemByRoute',
  type: 'action',
  unsanitizedApiName: 'sort-mail-item-by-route',
  osdkMetadata: $osdkMetadata,
};
