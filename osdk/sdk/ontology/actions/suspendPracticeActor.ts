import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace suspendPracticeActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorName: {
      displayName: 'ActorName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorStatus: {
      displayName: 'ActorStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    lastActionTimestamp: {
      displayName: 'LastActionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalActionsApproved: {
      displayName: 'TotalActionsApproved';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalActionsProposed: {
      displayName: 'TotalActionsProposed';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Suspends the practice actor's ability to propose further actions, requiring governor intervention to reactivate.
   */
  export interface Params {
    readonly actorName: ActionParam.PrimitiveType<'string'>;

    readonly actorStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastActionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalActionsApproved?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalActionsProposed?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Suspends the practice actor's ability to propose further actions, requiring governor intervention to reactivate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: suspendPracticeActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<suspendPracticeActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Suspends the practice actor's ability to propose further actions, requiring governor intervention to reactivate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorName
 * @param {ActionParam.PrimitiveType<"string">} actorStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} lastActionTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [totalActionsApproved]
 * @param {ActionParam.PrimitiveType<"integer">} [totalActionsProposed]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface suspendPracticeActor extends ActionDefinition<suspendPracticeActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'suspendPracticeActor';
    description: "Suspends the practice actor's ability to propose further actions, requiring governor intervention to reactivate.";
    displayName: 'Suspend Practice Actor';
    modifiedEntities: {
      PracticeActor: {
        created: true;
        modified: false;
      };
    };
    parameters: suspendPracticeActor.ParamsDefinition;
    rid: 'ri.action.suspend-practice-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'suspend-practice-actor';

    signatures: suspendPracticeActor.Signatures;
  };
  apiName: 'suspendPracticeActor';
  type: 'action';
  unsanitizedApiName: 'suspend-practice-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const suspendPracticeActor: suspendPracticeActor = {
  apiName: 'suspendPracticeActor',
  type: 'action',
  unsanitizedApiName: 'suspend-practice-actor',
  osdkMetadata: $osdkMetadata,
};
