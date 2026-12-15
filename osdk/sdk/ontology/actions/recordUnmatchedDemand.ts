import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordUnmatchedDemand {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    computedAt: {
      displayName: 'ComputedAt';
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
    requiredTempCelsius: {
      displayName: 'RequiredTempCelsius';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    unmetKw: {
      displayName: 'UnmetKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Log heat demand from a sink that could not be fulfilled during greedy allocation.
   */
  export interface Params {
    readonly computedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly requiredTempCelsius: ActionParam.PrimitiveType<'double'>;

    readonly unmetKw: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log heat demand from a sink that could not be fulfilled during greedy allocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordUnmatchedDemand.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordUnmatchedDemand.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log heat demand from a sink that could not be fulfilled during greedy allocation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} computedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} requiredTempCelsius
 * @param {ActionParam.PrimitiveType<"double">} unmetKw
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordUnmatchedDemand extends ActionDefinition<recordUnmatchedDemand.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordUnmatchedDemand';
    description: 'Log heat demand from a sink that could not be fulfilled during greedy allocation.';
    displayName: 'Record Unmatched Demand';
    modifiedEntities: {
      UnmatchedDemand: {
        created: true;
        modified: false;
      };
    };
    parameters: recordUnmatchedDemand.ParamsDefinition;
    rid: 'ri.action.record-unmatched-demand';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-unmatched-demand';

    signatures: recordUnmatchedDemand.Signatures;
  };
  apiName: 'recordUnmatchedDemand';
  type: 'action';
  unsanitizedApiName: 'record-unmatched-demand';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordUnmatchedDemand: recordUnmatchedDemand = {
  apiName: 'recordUnmatchedDemand',
  type: 'action',
  unsanitizedApiName: 'record-unmatched-demand',
  osdkMetadata: $osdkMetadata,
};
