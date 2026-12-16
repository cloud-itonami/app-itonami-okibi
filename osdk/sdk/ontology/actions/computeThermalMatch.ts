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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    distanceKm: {
      displayName: 'DistanceKm';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matchedKilowatts: {
      displayName: 'MatchedKilowatts';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    matchTimestamp: {
      displayName: 'MatchTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    qualityScore: {
      displayName: 'QualityScore';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    temperatureDeltaCelsius: {
      displayName: 'TemperatureDeltaCelsius';
      multiplicity: false;
      nullable: true;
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
   * Runs the greedy allocator to pair a HeatSource with a HeatSink under temperature cascade (≥5°C) and locality (≤5km) gates, producing a ThermalMatch with quality score.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distanceKm: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matchedKilowatts: ActionParam.PrimitiveType<'double'>;

    readonly matchTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly qualityScore: ActionParam.PrimitiveType<'double'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly temperatureDeltaCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Runs the greedy allocator to pair a HeatSource with a HeatSink under temperature cascade (≥5°C) and locality (≤5km) gates, producing a ThermalMatch with quality score.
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
 * Runs the greedy allocator to pair a HeatSource with a HeatSink under temperature cascade (≥5°C) and locality (≤5km) gates, producing a ThermalMatch with quality score.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} distanceKm
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} matchedKilowatts
 * @param {ActionParam.PrimitiveType<"timestamp">} [matchTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} qualityScore
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} [temperatureDeltaCelsius]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface computeThermalMatch extends ActionDefinition<computeThermalMatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'computeThermalMatch';
    description: 'Runs the greedy allocator to pair a HeatSource with a HeatSink under temperature cascade (≥5°C) and locality (≤5km) gates, producing a ThermalMatch with quality score.';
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
