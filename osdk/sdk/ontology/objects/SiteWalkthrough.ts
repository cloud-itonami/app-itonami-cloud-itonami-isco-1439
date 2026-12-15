import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ServiceEngagement } from './ServiceEngagement.js';
import type { ServiceQualityFinding } from './ServiceQualityFinding.js';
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

export namespace SiteWalkthrough {
  export type PropertyKeys =
    | 'checklistItemsFailed'
    | 'checklistItemsPassed'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'evidenceCaptured'
    | 'executionMode'
    | 'governanceStatus'
    | 'robotId'
    | 'updatedAt'
    | 'validationDigest'
    | 'walkthroughDate';

  export interface Links {
    readonly engagement: $SingleLinkAccessor<ServiceEngagement>;
    readonly findings: ServiceQualityFinding.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChecklistItemsFailed'
     */
    readonly checklistItemsFailed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChecklistItemsPassed'
     */
    readonly checklistItemsPassed: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EvidenceCaptured'
     */
    readonly evidenceCaptured: $PropType['boolean'] | undefined;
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
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WalkthroughDate'
     */
    readonly walkthroughDate: $PropType['timestamp'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SiteWalkthrough, SiteWalkthrough.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SiteWalkthrough.Props = keyof SiteWalkthrough.Props,
  > = $Osdk.Instance<SiteWalkthrough, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SiteWalkthrough.Props = keyof SiteWalkthrough.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SiteWalkthrough extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SiteWalkthrough';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SiteWalkthrough.ObjectSet;
    props: SiteWalkthrough.Props;
    linksType: SiteWalkthrough.Links;
    strictProps: SiteWalkthrough.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SiteWalkthrough';
    description: 'A single robot-performed walkthrough of a managed facility, capturing service-quality checklist evidence.';
    displayName: 'Site Walkthrough';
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
      engagement: $ObjectMetadata.Link<ServiceEngagement, false>;
      findings: $ObjectMetadata.Link<ServiceQualityFinding, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChecklistItemsFailed'
       */
      checklistItemsFailed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChecklistItemsPassed'
       */
      checklistItemsPassed: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EvidenceCaptured'
       */
      evidenceCaptured: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WalkthroughDate'
       */
      walkthroughDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
    };
    rid: 'ri.SiteWalkthrough';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SiteWalkthrough = {
  type: 'object',
  apiName: 'SiteWalkthrough',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SiteWalkthrough',
  },
} satisfies SiteWalkthrough & { internalDoNotUseMetadata: { rid: string } } as SiteWalkthrough;
