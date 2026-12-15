import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-okibi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHeatSource = defineObject({
  apiName: "HeatSource",
  displayName: "Waste-Heat Source",
  pluralDisplayName: "Waste-Heat Sources",
  description: "A facility or process that emits waste heat at a measurable temperature and power level.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    outputTempCelsius: dbl(),
    availableKw: dbl(),
    latitude: dbl(),
    longitude: dbl(),
    commissionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeatSink = defineObject({
  apiName: "HeatSink",
  displayName: "Heat-Demand Sink",
  pluralDisplayName: "Heat-Demand Sinks",
  description: "A facility or process that requires heat at a specific temperature for industrial or commercial use.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sinkName: str(),
    requiredTempCelsius: dbl(),
    demandKw: dbl(),
    latitude: dbl(),
    longitude: dbl(),
    operationalSince: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalMatch = defineObject({
  apiName: "ThermalMatch",
  displayName: "Thermal Match",
  pluralDisplayName: "Thermal Matchs",
  description: "A realized pairing of a heat source to a heat sink that satisfies both the temperature-cascade and locality gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qualityScore: dbl(),
    matchedKw: dbl(),
    temperatureDeltaCelsius: dbl(),
    distanceKm: dbl(),
    matchedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioVerification = defineObject({
  apiName: "MioVerification",
  displayName: "Mio Verification Record",
  pluralDisplayName: "Mio Verification Records",
  description: "A verification entry submitted to the mio backbone (R1) confirming a realized thermal match.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationStatus: str(),
    submittedAt: ts(),
    verifiedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnmatchedSurplus = defineObject({
  apiName: "UnmatchedSurplus",
  displayName: "Unmatched Surplus",
  pluralDisplayName: "Unmatched Surpluses",
  description: "Residual waste heat from a source that could not be allocated to any sink during greedy matching.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surplusKw: dbl(),
    surplusTempCelsius: dbl(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnmatchedDemand = defineObject({
  apiName: "UnmatchedDemand",
  displayName: "Unmatched Demand",
  pluralDisplayName: "Unmatched Demands",
  description: "Heat demand from a sink that could not be fulfilled during greedy matching.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unmetKw: dbl(),
    requiredTempCelsius: dbl(),
    computedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSourceProducesMatch = defineLink({
  apiName: "sourceProducesMatch",
  one: {
    object: objHeatSource,
    metadata: {
      apiName: "producedMatches",
      displayName: "producedMatches",
      pluralDisplayName: "producedMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalMatch,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSinkConsumesMatch = defineLink({
  apiName: "sinkConsumesMatch",
  one: {
    object: objHeatSink,
    metadata: {
      apiName: "consumedMatches",
      displayName: "consumedMatches",
      pluralDisplayName: "consumedMatches",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objThermalMatch,
    metadata: {
      apiName: "sinkRecord",
      displayName: "sinkRecord",
      pluralDisplayName: "sinkRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchVerifiedByMio = defineLink({
  apiName: "matchVerifiedByMio",
  one: {
    object: objThermalMatch,
    metadata: {
      apiName: "verificationRecords",
      displayName: "verificationRecords",
      pluralDisplayName: "verificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMioVerification,
    metadata: {
      apiName: "verifiedMatch",
      displayName: "verifiedMatch",
      pluralDisplayName: "verifiedMatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceYieldsSurplus = defineLink({
  apiName: "sourceYieldsSurplus",
  one: {
    object: objHeatSource,
    metadata: {
      apiName: "surplusRecords",
      displayName: "surplusRecords",
      pluralDisplayName: "surplusRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnmatchedSurplus,
    metadata: {
      apiName: "sourceRecord",
      displayName: "sourceRecord",
      pluralDisplayName: "sourceRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSinkHasUnmetDemand = defineLink({
  apiName: "sinkHasUnmetDemand",
  one: {
    object: objHeatSink,
    metadata: {
      apiName: "unmetDemandRecords",
      displayName: "unmetDemandRecords",
      pluralDisplayName: "unmetDemandRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnmatchedDemand,
    metadata: {
      apiName: "sinkRecord",
      displayName: "sinkRecord",
      pluralDisplayName: "sinkRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionComputeThermalMatch = defineCreateObjectAction({
  objectType: objThermalMatch,
  apiName: "compute-thermal-match",
  displayName: "Compute Thermal Match",
  description: "Evaluate a source-sink pair against the temperature-cascade gate (source.temp ≥ sink.required_temp + 5°C) and the locality gate (distance ≤ 5 km), then compute quality score and ma",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qualityScore: reqDbl(),
    matchedKw: reqDbl(),
    temperatureDeltaCelsius: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitMioVerification = defineCreateObjectAction({
  objectType: objMioVerification,
  apiName: "submit-mio-verification",
  displayName: "Submit Mio Verification",
  description: "Submit a realized thermal match to the mio verification backbone (R1) for confirmation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    submittedAt: reqTs(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordUnmatchedSurplus = defineCreateObjectAction({
  objectType: objUnmatchedSurplus,
  apiName: "record-unmatched-surplus",
  displayName: "Record Unmatched Surplus",
  description: "Log residual waste heat from a source that could not be allocated to any sink during greedy allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surplusKw: reqDbl(),
    surplusTempCelsius: reqDbl(),
    computedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordUnmatchedDemand = defineCreateObjectAction({
  objectType: objUnmatchedDemand,
  apiName: "record-unmatched-demand",
  displayName: "Record Unmatched Demand",
  description: "Log heat demand from a sink that could not be fulfilled during greedy allocation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unmetKw: reqDbl(),
    requiredTempCelsius: reqDbl(),
    computedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmMioVerification = defineCreateObjectAction({
  objectType: objMioVerification,
  apiName: "confirm-mio-verification",
  displayName: "Confirm Mio Verification",
  description: "Mark a pending mio verification record as confirmed after backbone validation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    submittedAt: reqTs(),
    verifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
