import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeAllergyScreening {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bookingId: {
      displayName: 'BookingId';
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
    customerRef: {
      displayName: 'CustomerRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    knownAllergens: {
      displayName: 'KnownAllergens';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patchTestRequired: {
      displayName: 'PatchTestRequired';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    riskLevel: {
      displayName: 'RiskLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningDate: {
      displayName: 'ScreeningDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Records the completion of an allergy screening, updates the risk level, and flags whether a patch test is required.
   */
  export interface Params {
    readonly bookingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly customerRef: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly knownAllergens: ActionParam.PrimitiveType<'string'>;

    readonly patchTestRequired: ActionParam.PrimitiveType<'boolean'>;

    readonly riskLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the completion of an allergy screening, updates the risk level, and flags whether a patch test is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeAllergyScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeAllergyScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the completion of an allergy screening, updates the risk level, and flags whether a patch test is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [bookingId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} customerRef
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} knownAllergens
 * @param {ActionParam.PrimitiveType<"boolean">} patchTestRequired
 * @param {ActionParam.PrimitiveType<"string">} [riskLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningDate]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeAllergyScreening extends ActionDefinition<completeAllergyScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeAllergyScreening';
    description: 'Records the completion of an allergy screening, updates the risk level, and flags whether a patch test is required.';
    displayName: 'Complete Allergy Screening';
    modifiedEntities: {
      AllergyScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: completeAllergyScreening.ParamsDefinition;
    rid: 'ri.action.complete-allergy-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-allergy-screening';

    signatures: completeAllergyScreening.Signatures;
  };
  apiName: 'completeAllergyScreening';
  type: 'action';
  unsanitizedApiName: 'complete-allergy-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeAllergyScreening: completeAllergyScreening = {
  apiName: 'completeAllergyScreening',
  type: 'action',
  unsanitizedApiName: 'complete-allergy-screening',
  osdkMetadata: $osdkMetadata,
};
