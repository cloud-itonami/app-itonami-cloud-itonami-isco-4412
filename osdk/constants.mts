export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4412" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-441-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.mailsortingdeliverypractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4412" as const;
export const ONTOLOGY_DISPLAY_NAME = "Mail Sorting & Delivery Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent mail sorting and local-delivery practice where a robotics actor proposes routing actions under a Mail Services Governor gate." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/mail-sorting-delivery-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MailItem": "entityId",
  "DeliveryRoute": "entityId",
  "SortingRobot": "entityId",
  "GovernorGate": "entityId",
  "DeliveryRecord": "entityId",
  "MailActorProposal": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "sort-mail-item-by-route": {
    "objectType": "MailItem",
    "primaryKey": "entityId"
  },
  "dispatch-robot-on-route": {
    "objectType": "SortingRobot",
    "primaryKey": "entityId"
  },
  "submit-proposal-to-governor": {
    "objectType": "MailActorProposal",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "record-delivery-outcome": {
    "objectType": "DeliveryRecord",
    "primaryKey": "entityId"
  },
  "deactivate-delivery-route": {
    "objectType": "DeliveryRoute",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
