export const REPO_FULL_NAME = "cloud-itonami/app-itonami-okibi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-okibi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.okibithermalmatching" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOkibi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Okibi Thermal Matching Market" as const;
export const ONTOLOGY_SUMMARY = "Ontology for matching waste-heat sources to heat-demand sinks under temperature-cascade and locality gates, then routing realized matches to the mio verification backbone." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/okibi-thermal-matching-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "HeatSource": "entityId",
  "HeatSink": "entityId",
  "ThermalMatch": "entityId",
  "MioVerification": "entityId",
  "UnmatchedSurplus": "entityId",
  "UnmatchedDemand": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "compute-thermal-match": {
    "objectType": "ThermalMatch",
    "primaryKey": "entityId"
  },
  "submit-mio-verification": {
    "objectType": "MioVerification",
    "primaryKey": "entityId"
  },
  "record-unmatched-surplus": {
    "objectType": "UnmatchedSurplus",
    "primaryKey": "entityId"
  },
  "record-unmatched-demand": {
    "objectType": "UnmatchedDemand",
    "primaryKey": "entityId"
  },
  "confirm-mio-verification": {
    "objectType": "MioVerification",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
