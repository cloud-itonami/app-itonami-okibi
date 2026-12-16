import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objHeatSource = defineObject({
  apiName: "HeatSource",
  displayName: "Heat Source",
  pluralDisplayName: "Heat Sources",
  description: "A facility or process emitting waste heat available for capture and redistribution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sourceName: str(),
    temperatureCelsius: dbl(),
    availableKilowatts: dbl(),
    latitude: dbl(),
    longitude: dbl(),
    sourceType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHeatSink = defineObject({
  apiName: "HeatSink",
  displayName: "Heat Demand Sink",
  pluralDisplayName: "Heat Demand Sinks",
  description: "A facility or process requiring thermal energy input, distinct from cooling loads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sinkName: str(),
    requiredTempCelsius: dbl(),
    demandKilowatts: dbl(),
    latitude: dbl(),
    longitude: dbl(),
    sinkType: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objThermalMatch = defineObject({
  apiName: "ThermalMatch",
  displayName: "Thermal Match",
  pluralDisplayName: "Thermal Matchs",
  description: "A realized pairing of a heat source to a heat sink satisfying both temperature cascade and locality gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    qualityScore: dbl(),
    matchedKilowatts: dbl(),
    distanceKm: dbl(),
    temperatureDeltaCelsius: dbl(),
    matchTimestamp: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMioVerification = defineObject({
  apiName: "MioVerification",
  displayName: "Mio Verification Record",
  pluralDisplayName: "Mio Verification Records",
  description: "A verification event submitted to the Mio backbone (R1) confirming or rejecting a thermal match.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationStatus: str(),
    submittedAt: ts(),
    resolvedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnmatchedDemand = defineObject({
  apiName: "UnmatchedDemand",
  displayName: "Unmatched Demand",
  pluralDisplayName: "Unmatched Demands",
  description: "A heat demand that could not be satisfied by any available source under current gates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    unmetKilowatts: dbl(),
    shortfallReason: str(),
    recordedAt: ts(),
    isResolved: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objUnmatchedSurplus = defineObject({
  apiName: "UnmatchedSurplus",
  displayName: "Unmatched Surplus",
  pluralDisplayName: "Unmatched Surpluses",
  description: "Waste heat supply that exceeded all matched demand within the locality window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    surplusKilowatts: dbl(),
    surplusReason: str(),
    recordedAt: ts(),
    isDissipated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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
      apiName: "sourceFacility",
      displayName: "sourceFacility",
      pluralDisplayName: "sourceFacility",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchServesSink = defineLink({
  apiName: "matchServesSink",
  one: {
    object: objThermalMatch,
    metadata: {
      apiName: "servedSinks",
      displayName: "servedSinks",
      pluralDisplayName: "servedSinks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeatSink,
    metadata: {
      apiName: "matchRecord",
      displayName: "matchRecord",
      pluralDisplayName: "matchRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMatchRequiresVerification = defineLink({
  apiName: "matchRequiresVerification",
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

export const linkSinkHasUnmetDemand = defineLink({
  apiName: "sinkHasUnmetDemand",
  one: {
    object: objHeatSink,
    metadata: {
      apiName: "unmetDemands",
      displayName: "unmetDemands",
      pluralDisplayName: "unmetDemands",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objUnmatchedDemand,
    metadata: {
      apiName: "demandSink",
      displayName: "demandSink",
      pluralDisplayName: "demandSink",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSourceHasUnmatchedSurplus = defineLink({
  apiName: "sourceHasUnmatchedSurplus",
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
      apiName: "surplusSource",
      displayName: "surplusSource",
      pluralDisplayName: "surplusSource",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "okibiThermalMatchingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "okibiThermalMatchingGovernedRecords",
      displayName: "okibiThermalMatchingGovernedRecords",
      pluralDisplayName: "okibiThermalMatchingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeatSource,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "okibiThermalMatchingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "okibiThermalMatchingDomainItems",
      displayName: "okibiThermalMatchingDomainItems",
      pluralDisplayName: "okibiThermalMatchingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHeatSource,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionComputeThermalMatch = defineCreateObjectAction({
  objectType: objThermalMatch,
  apiName: "compute-thermal-match",
  displayName: "Compute Thermal Match",
  description: "Runs the greedy allocator to pair a HeatSource with a HeatSink under temperature cascade (≥5°C) and locality (≤5km) gates, producing a ThermalMatch with quality score.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    qualityScore: reqDbl(),
    matchedKilowatts: reqDbl(),
    distanceKm: reqDbl(),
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
  description: "Submits a ThermalMatch to the Mio verification backbone (R1) for approval, generating a verification record with SUBMITTED status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    submittedAt: reqTs(),
    resolvedAt: reqTs(),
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
  description: "Approves or rejects a pending MioVerification record, updating status to APPROVED or REJECTED and setting resolvedAt timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationStatus: reqStr(),
    submittedAt: reqTs(),
    resolvedAt: reqTs(),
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
  description: "Logs a heat demand that could not be satisfied during allocation, capturing unmet kilowatts and shortfall reason.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    unmetKilowatts: reqDbl(),
    shortfallReason: reqStr(),
    recordedAt: reqTs(),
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
  description: "Logs waste heat supply that exceeded all matched demand within the locality window, capturing surplus kilowatts and reason.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    surplusKilowatts: reqDbl(),
    surplusReason: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
