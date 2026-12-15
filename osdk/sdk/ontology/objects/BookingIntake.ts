import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AllergyScreening } from './AllergyScreening.js';
import type { TreatmentPerformance } from './TreatmentPerformance.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BookingIntake {
  export type PropertyKeys =
    | 'bookingId'
    | 'createdAt'
    | 'customerName'
    | 'egressPermitted'
    | 'estimatedCost'
    | 'executionMode'
    | 'governanceStatus'
    | 'scheduledEnd'
    | 'scheduledStart'
    | 'serviceCode'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly performances: TreatmentPerformance.ObjectSet;
    readonly screenings: AllergyScreening.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BookingId'
     */
    readonly bookingId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CustomerName'
     */
    readonly customerName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EstimatedCost'
     */
    readonly estimatedCost: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledEnd'
     */
    readonly scheduledEnd: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledStart'
     */
    readonly scheduledStart: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ServiceCode'
     */
    readonly serviceCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BookingIntake, BookingIntake.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookingIntake.Props = keyof BookingIntake.Props,
  > = $Osdk.Instance<BookingIntake, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BookingIntake.Props = keyof BookingIntake.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BookingIntake extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BookingIntake';
  primaryKeyApiName: 'bookingId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BookingIntake.ObjectSet;
    props: BookingIntake.Props;
    linksType: BookingIntake.Links;
    strictProps: BookingIntake.StrictProps;
    requiredProps: 'bookingId';
    apiName: 'BookingIntake';
    description: 'A customer booking record for a hairdressing or beauty-treatment service, capturing scheduling, service selection, and intake details.';
    displayName: 'Booking Intake';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      performances: $ObjectMetadata.Link<TreatmentPerformance, true>;
      screenings: $ObjectMetadata.Link<AllergyScreening, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'bookingId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BookingId'
       */
      bookingId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CustomerName'
       */
      customerName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EstimatedCost'
       */
      estimatedCost: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledEnd'
       */
      scheduledEnd: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledStart'
       */
      scheduledStart: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ServiceCode'
       */
      serviceCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.BookingIntake';
    status: 'ACTIVE';
    titleProperty: 'bookingId';
    type: 'object';
    visibility: undefined;
  };
}

export const BookingIntake = {
  type: 'object',
  apiName: 'BookingIntake',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'bookingId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BookingIntake',
  },
} satisfies BookingIntake & { internalDoNotUseMetadata: { rid: string } } as BookingIntake;
