import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace computeThermalMatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distanceKm: {
      displayName: 'DistanceKm';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    matchedAt: {
      displayName: 'MatchedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    matchedKw: {
      displayName: 'MatchedKw';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    temperatureDeltaCelsius: {
      displayName: 'TemperatureDeltaCelsius';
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
   * Evaluate a source-sink pair against the temperature-cascade gate (source.temp ≥ sink.required_temp + 5°C) and the locality gate (distance ≤ 5 km), then compute quality score and ma
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distanceKm?: ActionParam.PrimitiveType<'double'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly matchedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly matchedKw: ActionParam.PrimitiveType<'double'>;

    readonly qualityScore: ActionParam.PrimitiveType<'double'>;

    readonly temperatureDeltaCelsius: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluate a source-sink pair against the temperature-cascade gate (source.temp ≥ sink.required_temp + 5°C) and the locality gate (distance ≤ 5 km), then compute quality score and ma
     */
    applyAction<OP extends ApplyActionOptions>(
      args: computeThermalMatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<computeThermalMatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluate a source-sink pair against the temperature-cascade gate (source.temp ≥ sink.required_temp + 5°C) and the locality gate (distance ≤ 5 km), then compute quality score and ma
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [distanceKm]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [matchedAt]
 * @param {ActionParam.PrimitiveType<"double">} matchedKw
 * @param {ActionParam.PrimitiveType<"double">} qualityScore
 * @param {ActionParam.PrimitiveType<"double">} temperatureDeltaCelsius
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeThermalMatch extends ActionDefinition<computeThermalMatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeThermalMatch';
    description: 'Evaluate a source-sink pair against the temperature-cascade gate (source.temp ≥ sink.required_temp + 5°C) and the locality gate (distance ≤ 5 km), then compute quality score and ma';
    displayName: 'Compute Thermal Match';
    modifiedEntities: {
      ThermalMatch: {
        created: true;
        modified: false;
      };
    };
    parameters: computeThermalMatch.ParamsDefinition;
    rid: 'ri.action.compute-thermal-match';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'compute-thermal-match';

    signatures: computeThermalMatch.Signatures;
  };
  apiName: 'computeThermalMatch';
  type: 'action';
  unsanitizedApiName: 'compute-thermal-match';
  osdkMetadata: typeof $osdkMetadata;
}

export const computeThermalMatch: computeThermalMatch = {
  apiName: 'computeThermalMatch',
  type: 'action',
  unsanitizedApiName: 'compute-thermal-match',
  osdkMetadata: $osdkMetadata,
};
