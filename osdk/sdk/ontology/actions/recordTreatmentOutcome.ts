import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordTreatmentOutcome {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bookingRef: {
      displayName: 'BookingRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    durationMinutes: {
      displayName: 'DurationMinutes';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    followUpRequired: {
      displayName: 'FollowUpRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    operatorId: {
      displayName: 'OperatorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    performanceId: {
      displayName: 'PerformanceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    productsUsed: {
      displayName: 'ProductsUsed';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    qualityRating: {
      displayName: 'QualityRating';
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
   * Logs the final outcome of a treatment session including duration, products used, quality rating, and follow-up requirements.
   */
  export interface Params {
    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly bookingRef: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly durationMinutes: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly followUpRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId?: ActionParam.PrimitiveType<'string'> | null;

    readonly operatorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly performanceId: ActionParam.PrimitiveType<'string'>;

    readonly productsUsed: ActionParam.PrimitiveType<'string'>;

    readonly qualityRating?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the final outcome of a treatment session including duration, products used, quality rating, and follow-up requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordTreatmentOutcome.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordTreatmentOutcome.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the final outcome of a treatment session including duration, products used, quality rating, and follow-up requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"string">} bookingRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} durationMinutes
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [followUpRequired]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ledgerEntryId]
 * @param {ActionParam.PrimitiveType<"string">} [operatorId]
 * @param {ActionParam.PrimitiveType<"string">} performanceId
 * @param {ActionParam.PrimitiveType<"string">} productsUsed
 * @param {ActionParam.PrimitiveType<"double">} [qualityRating]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordTreatmentOutcome extends ActionDefinition<recordTreatmentOutcome.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordTreatmentOutcome';
    description: 'Logs the final outcome of a treatment session including duration, products used, quality rating, and follow-up requirements.';
    displayName: 'Record Treatment Outcome';
    modifiedEntities: {
      TreatmentPerformance: {
        created: true;
        modified: false;
      };
    };
    parameters: recordTreatmentOutcome.ParamsDefinition;
    rid: 'ri.action.record-treatment-outcome';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-treatment-outcome';

    signatures: recordTreatmentOutcome.Signatures;
  };
  apiName: 'recordTreatmentOutcome';
  type: 'action';
  unsanitizedApiName: 'record-treatment-outcome';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordTreatmentOutcome: recordTreatmentOutcome = {
  apiName: 'recordTreatmentOutcome',
  type: 'action',
  unsanitizedApiName: 'record-treatment-outcome',
  osdkMetadata: $osdkMetadata,
};
