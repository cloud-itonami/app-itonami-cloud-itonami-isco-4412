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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4412 under ADR-2608130100 and ADR-0093.",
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

export const objMailItem = defineObject({
  apiName: "MailItem",
  displayName: "Mail Item",
  pluralDisplayName: "Mail Items",
  description: "A physical mail item tracked through sorting and delivery within the practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trackingCode: str(),
    originPostOffice: str(),
    destinationAddress: str(),
    serviceClass: str(),
    weightGrams: dbl(),
    receivedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRoute = defineObject({
  apiName: "DeliveryRoute",
  displayName: "Delivery Route",
  pluralDisplayName: "Delivery Routes",
  description: "A defined geographic route assigned to the sorting robot for last-mile delivery.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    routeCode: str(),
    coverageZone: str(),
    estimatedDurationMinutes: int(),
    isActive: bool(),
    lastModifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSortingRobot = defineObject({
  apiName: "SortingRobot",
  displayName: "Sorting Robot",
  pluralDisplayName: "Sorting Robots",
  description: "The autonomous robotics unit that performs physical mail sorting and delivery under governor gating.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    robotId: str(),
    currentRouteCode: str(),
    batteryLevelPercent: dbl(),
    isOperational: bool(),
    lastTelemetryAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance checkpoint that gates proposed actions from the actor before execution.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateId: str(),
    gateLevel: str(),
    requiresHumanSignOff: bool(),
    lastEvaluatedAt: ts(),
    approvalQueueDepth: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDeliveryRecord = defineObject({
  apiName: "DeliveryRecord",
  displayName: "Delivery Record",
  pluralDisplayName: "Delivery Records",
  description: "An immutable audit-ledger entry recording a completed or attempted delivery event.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    recordId: str(),
    outcomeStatus: str(),
    proofOfDeliverySignature: str(),
    completedAt: ts(),
    governorApprovalRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMailActorProposal = defineObject({
  apiName: "MailActorProposal",
  displayName: "Mail Actor Proposal",
  pluralDisplayName: "Mail Actor Proposals",
  description: "A proposed action generated by the mailrouting actor for governor review.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalId: str(),
    proposedActionType: str(),
    confidenceScore: dbl(),
    submittedAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMailItemAssignedToRoute = defineLink({
  apiName: "mailItemAssignedToRoute",
  one: {
    object: objMailItem,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "routeMailItems",
      displayName: "routeMailItems",
      pluralDisplayName: "routeMailItems",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRouteExecutedByRobot = defineLink({
  apiName: "routeExecutedByRobot",
  one: {
    object: objDeliveryRoute,
    metadata: {
      apiName: "executingRobots",
      displayName: "executingRobots",
      pluralDisplayName: "executingRobots",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSortingRobot,
    metadata: {
      apiName: "assignedRoutes",
      displayName: "assignedRoutes",
      pluralDisplayName: "assignedRoutes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRobotProposalSubmittedToGate = defineLink({
  apiName: "robotProposalSubmittedToGate",
  one: {
    object: objMailActorProposal,
    metadata: {
      apiName: "governedProposals",
      displayName: "governedProposals",
      pluralDisplayName: "governedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "submittingGate",
      displayName: "submittingGate",
      pluralDisplayName: "submittingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGateApprovalYieldsRecord = defineLink({
  apiName: "gateApprovalYieldsRecord",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "authorizedRecords",
      displayName: "authorizedRecords",
      pluralDisplayName: "authorizedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "authorizingGate",
      displayName: "authorizingGate",
      pluralDisplayName: "authorizingGate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDeliveryRecordCoversMailItem = defineLink({
  apiName: "deliveryRecordCoversMailItem",
  one: {
    object: objDeliveryRecord,
    metadata: {
      apiName: "coveredMailItems",
      displayName: "coveredMailItems",
      pluralDisplayName: "coveredMailItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMailItem,
    metadata: {
      apiName: "deliveryRecords",
      displayName: "deliveryRecords",
      pluralDisplayName: "deliveryRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSortMailItemByRoute = defineCreateObjectAction({
  objectType: objMailItem,
  apiName: "sort-mail-item-by-route",
  displayName: "Sort Mail Item by Route",
  description: "Assigns a mail item to a delivery route based on destination address and current robot capacity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trackingCode: reqStr(),
    originPostOffice: reqStr(),
    destinationAddress: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchRobotOnRoute = defineCreateObjectAction({
  objectType: objSortingRobot,
  apiName: "dispatch-robot-on-route",
  displayName: "Dispatch Robot on Route",
  description: "Assigns an active delivery route to the sorting robot for physical execution.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    robotId: reqStr(),
    currentRouteCode: reqStr(),
    batteryLevelPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProposalToGovernor = defineCreateObjectAction({
  objectType: objMailActorProposal,
  apiName: "submit-proposal-to-governor",
  displayName: "Submit Proposal to Governor",
  description: "Routes a proposed actor action to the appropriate governor gate for evaluation and approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalId: reqStr(),
    proposedActionType: reqStr(),
    confidenceScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records human or automated approval of a gated action proposal at the specified governance level.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateId: reqStr(),
    gateLevel: reqStr(),
    requiresHumanSignOff: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDeliveryOutcome = defineCreateObjectAction({
  objectType: objDeliveryRecord,
  apiName: "record-delivery-outcome",
  displayName: "Record Delivery Outcome",
  description: "Creates an immutable audit-ledger entry documenting the result of a delivery attempt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    recordId: reqStr(),
    outcomeStatus: reqStr(),
    proofOfDeliverySignature: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateDeliveryRoute = defineCreateObjectAction({
  objectType: objDeliveryRoute,
  apiName: "deactivate-delivery-route",
  displayName: "Deactivate Delivery Route",
  description: "Marks a delivery route as inactive, preventing further mail assignment to it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    routeCode: reqStr(),
    coverageZone: reqStr(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
