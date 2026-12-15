export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9602" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-960-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hairdressingbeautytreatment" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9602" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISIC 9602 Hairdressing & Beauty Treatment Ontology" as const;
export const ONTOLOGY_SUMMARY = "A Palantir Foundry ontology for the hairdressing and beauty-treatment business domain covering booking intake, jurisdiction assessment, allergy screening, treatment performance, and operator governanc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hairdressing-beauty-treatment-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "BookingIntake": "bookingId",
  "JurisdictionAssessment": "assessmentId",
  "AllergyScreening": "screeningId",
  "TreatmentPerformance": "performanceId",
  "SalonOperator": "operatorId",
  "GovernanceLedger": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "confirm-booking-intake": {
    "objectType": "BookingIntake",
    "primaryKey": "bookingId"
  },
  "complete-allergy-screening": {
    "objectType": "AllergyScreening",
    "primaryKey": "screeningId"
  },
  "record-treatment-outcome": {
    "objectType": "TreatmentPerformance",
    "primaryKey": "performanceId"
  },
  "renew-jurisdiction-assessment": {
    "objectType": "JurisdictionAssessment",
    "primaryKey": "assessmentId"
  },
  "log-governance-intervention": {
    "objectType": "GovernanceLedger",
    "primaryKey": "ledgerEntryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
