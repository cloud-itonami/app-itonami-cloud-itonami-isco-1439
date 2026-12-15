import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistItemsFailed: {
      displayName: 'ChecklistItemsFailed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    checklistItemsPassed: {
      displayName: 'ChecklistItemsPassed';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    evidenceCaptured: {
      displayName: 'EvidenceCaptured';
      multiplicity: false;
      nullable: true;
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
    robotId: {
      displayName: 'RobotId';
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
    walkthroughDate: {
      displayName: 'WalkthroughDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Creates a new site walkthrough record for a given service engagement, dispatched by the practice actor to the site-walkthrough robot.
   */
  export interface Params {
    readonly checklistItemsFailed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly checklistItemsPassed: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceCaptured?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly walkthroughDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new site walkthrough record for a given service engagement, dispatched by the practice actor to the site-walkthrough robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new site walkthrough record for a given service engagement, dispatched by the practice actor to the site-walkthrough robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [checklistItemsFailed]
 * @param {ActionParam.PrimitiveType<"integer">} checklistItemsPassed
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"boolean">} [evidenceCaptured]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} robotId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} walkthroughDate
 */
export interface proposeWalkthrough extends ActionDefinition<proposeWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeWalkthrough';
    description: 'Creates a new site walkthrough record for a given service engagement, dispatched by the practice actor to the site-walkthrough robot.';
    displayName: 'Propose Site Walkthrough';
    modifiedEntities: {
      SiteWalkthrough: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeWalkthrough.ParamsDefinition;
    rid: 'ri.action.propose-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-walkthrough';

    signatures: proposeWalkthrough.Signatures;
  };
  apiName: 'proposeWalkthrough';
  type: 'action';
  unsanitizedApiName: 'propose-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeWalkthrough: proposeWalkthrough = {
  apiName: 'proposeWalkthrough',
  type: 'action',
  unsanitizedApiName: 'propose-walkthrough',
  osdkMetadata: $osdkMetadata,
};
