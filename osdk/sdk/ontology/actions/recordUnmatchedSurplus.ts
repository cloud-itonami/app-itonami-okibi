import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordUnmatchedSurplus {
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
    surplusKw: {
      displayName: 'SurplusKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    surplusTempCelsius: {
      displayName: 'SurplusTempCelsius';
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
   * Log residual waste heat from a source that could not be allocated to any sink during greedy allocation.
   */
  export interface Params {
    readonly computedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly surplusKw: ActionParam.PrimitiveType<'double'>;

    readonly surplusTempCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log residual waste heat from a source that could not be allocated to any sink during greedy allocation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordUnmatchedSurplus.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordUnmatchedSurplus.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log residual waste heat from a source that could not be allocated to any sink during greedy allocation.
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
 * @param {ActionParam.PrimitiveType<"double">} surplusKw
 * @param {ActionParam.PrimitiveType<"double">} surplusTempCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordUnmatchedSurplus extends ActionDefinition<recordUnmatchedSurplus.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordUnmatchedSurplus';
    description: 'Log residual waste heat from a source that could not be allocated to any sink during greedy allocation.';
    displayName: 'Record Unmatched Surplus';
    modifiedEntities: {
      UnmatchedSurplus: {
        created: true;
        modified: false;
      };
    };
    parameters: recordUnmatchedSurplus.ParamsDefinition;
    rid: 'ri.action.record-unmatched-surplus';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-unmatched-surplus';

    signatures: recordUnmatchedSurplus.Signatures;
  };
  apiName: 'recordUnmatchedSurplus';
  type: 'action';
  unsanitizedApiName: 'record-unmatched-surplus';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordUnmatchedSurplus: recordUnmatchedSurplus = {
  apiName: 'recordUnmatchedSurplus',
  type: 'action',
  unsanitizedApiName: 'record-unmatched-surplus',
  osdkMetadata: $osdkMetadata,
};
