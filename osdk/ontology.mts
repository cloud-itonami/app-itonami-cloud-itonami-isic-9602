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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9602 under ADR-2608130100 and ADR-0093.",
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

export const objBookingIntake = defineObject({
  apiName: "BookingIntake",
  displayName: "Booking Intake",
  pluralDisplayName: "Booking Intakes",
  description: "A customer booking record for a hairdressing or beauty-treatment service, capturing scheduling, service selection, and intake details.",
  primaryKeyPropertyApiName: "bookingId",
  titlePropertyApiName: "bookingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    bookingId: str(),
    customerName: str(),
    serviceCode: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    estimatedCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionAssessment = defineObject({
  apiName: "JurisdictionAssessment",
  displayName: "Jurisdiction Assessment",
  pluralDisplayName: "Jurisdiction Assessments",
  description: "A regulatory compliance assessment for a salon operating within a specific jurisdiction, tracking licensing status and local requirements.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    jurisdictionCode: str(),
    licenseStatus: str(),
    lastReviewed: ts(),
    complianceScore: dbl(),
    requiresInspection: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAllergyScreening = defineObject({
  apiName: "AllergyScreening",
  displayName: "Allergy Screening",
  pluralDisplayName: "Allergy Screenings",
  description: "A pre-treatment allergy and sensitivity screening record for a customer, documenting known reactions and product sensitivities.",
  primaryKeyPropertyApiName: "screeningId",
  titlePropertyApiName: "screeningId",
  implementsInterfaces: interfaceMapping,
  properties: {
    screeningId: str(),
    customerRef: str(),
    knownAllergens: str(),
    patchTestRequired: bool(),
    screeningDate: ts(),
    riskLevel: str(),
    bookingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTreatmentPerformance = defineObject({
  apiName: "TreatmentPerformance",
  displayName: "Treatment Performance",
  pluralDisplayName: "Treatment Performances",
  description: "A record of a completed treatment session, capturing outcomes, duration, products used, and quality metrics.",
  primaryKeyPropertyApiName: "performanceId",
  titlePropertyApiName: "performanceId",
  implementsInterfaces: interfaceMapping,
  properties: {
    performanceId: str(),
    bookingRef: str(),
    durationMinutes: int(),
    productsUsed: str(),
    qualityRating: dbl(),
    completedAt: ts(),
    followUpRequired: bool(),
    bookingId: str(),
    operatorId: str(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSalonOperator = defineObject({
  apiName: "SalonOperator",
  displayName: "Salon Operator",
  pluralDisplayName: "Salon Operators",
  description: "A licensed salon operator entity responsible for performing treatments and maintaining compliance within their jurisdiction.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    licenseNumber: str(),
    certifications: str(),
    activeSince: ts(),
    isAvailable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceLedger = defineObject({
  apiName: "GovernanceLedger",
  displayName: "Governance Ledger",
  pluralDisplayName: "Governance Ledgers",
  description: "An immutable audit ledger entry recording governance decisions, safety interventions, and compliance events for the salon operation.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    eventType: str(),
    actorId: str(),
    eventTimestamp: ts(),
    decisionRationale: str(),
    isEscalated: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBookingHasScreening = defineLink({
  apiName: "bookingHasScreening",
  one: {
    object: objBookingIntake,
    metadata: {
      apiName: "screenings",
      displayName: "screenings",
      pluralDisplayName: "screenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAllergyScreening,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkBookingFulfillsPerformance = defineLink({
  apiName: "bookingFulfillsPerformance",
  one: {
    object: objBookingIntake,
    metadata: {
      apiName: "performances",
      displayName: "performances",
      pluralDisplayName: "performances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPerformance,
    metadata: {
      apiName: "booking",
      displayName: "booking",
      pluralDisplayName: "booking",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "bookingId",
});

export const linkOperatorPerformsTreatment = defineLink({
  apiName: "operatorPerformsTreatment",
  one: {
    object: objSalonOperator,
    metadata: {
      apiName: "treatments",
      displayName: "treatments",
      pluralDisplayName: "treatments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPerformance,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkOperatorCoveredByAssessment = defineLink({
  apiName: "operatorCoveredByAssessment",
  one: {
    object: objSalonOperator,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionAssessment,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkGovernanceTracksEvent = defineLink({
  apiName: "governanceTracksEvent",
  one: {
    object: objGovernanceLedger,
    metadata: {
      apiName: "trackedPerformances",
      displayName: "trackedPerformances",
      pluralDisplayName: "trackedPerformances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTreatmentPerformance,
    metadata: {
      apiName: "governanceEntry",
      displayName: "governanceEntry",
      pluralDisplayName: "governanceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionConfirmBookingIntake = defineCreateObjectAction({
  objectType: objBookingIntake,
  apiName: "confirm-booking-intake",
  displayName: "Confirm Booking Intake",
  description: "Confirms a pending booking, validates operator availability, and transitions the booking status to confirmed.",
  status: "active",
  parameterConfiguration: {
    bookingId: reqStr(),
    customerName: reqStr(),
    serviceCode: reqStr(),
    scheduledStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteAllergyScreening = defineCreateObjectAction({
  objectType: objAllergyScreening,
  apiName: "complete-allergy-screening",
  displayName: "Complete Allergy Screening",
  description: "Records the completion of an allergy screening, updates the risk level, and flags whether a patch test is required.",
  status: "active",
  parameterConfiguration: {
    screeningId: reqStr(),
    customerRef: reqStr(),
    knownAllergens: reqStr(),
    patchTestRequired: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordTreatmentOutcome = defineCreateObjectAction({
  objectType: objTreatmentPerformance,
  apiName: "record-treatment-outcome",
  displayName: "Record Treatment Outcome",
  description: "Logs the final outcome of a treatment session including duration, products used, quality rating, and follow-up requirements.",
  status: "active",
  parameterConfiguration: {
    performanceId: reqStr(),
    bookingRef: reqStr(),
    durationMinutes: reqInt(),
    productsUsed: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRenewJurisdictionAssessment = defineCreateObjectAction({
  objectType: objJurisdictionAssessment,
  apiName: "renew-jurisdiction-assessment",
  displayName: "Renew Jurisdiction Assessment",
  description: "Initiates a compliance review for a jurisdiction assessment, updating the last-reviewed timestamp and recalculating the compliance score.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    jurisdictionCode: reqStr(),
    licenseStatus: reqStr(),
    lastReviewed: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogGovernanceIntervention = defineCreateObjectAction({
  objectType: objGovernanceLedger,
  apiName: "log-governance-intervention",
  displayName: "Log Governance Intervention",
  description: "Appends a new governance event to the audit ledger, recording the actor, rationale, and escalation status for safety or compliance interventions.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    eventType: reqStr(),
    actorId: reqStr(),
    eventTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
