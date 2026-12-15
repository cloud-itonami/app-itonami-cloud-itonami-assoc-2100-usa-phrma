export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-2100-usa-phrma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-21-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.phrmapharmarulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc2100UsaPh" as const;
export const ONTOLOGY_DISPLAY_NAME = "PhRMA Pharmaceutical Manufacturing Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking PhRMA industry self-regulatory rules, compliance obligations, and audit evidence across the US pharmaceutical manufacturing sector (ISIC 2100)." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/phrma-pharma-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PharmaRegulatoryRule": "entityId",
  "MemberCompany": "entityId",
  "ComplianceObligation": "entityId",
  "AuditEvidenceRecord": "entityId",
  "SanctionEvent": "entityId",
  "RuleRevision": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-new-rule": {
    "objectType": "PharmaRegulatoryRule",
    "primaryKey": "entityId"
  },
  "submit-compliance-evidence": {
    "objectType": "AuditEvidenceRecord",
    "primaryKey": "entityId"
  },
  "issue-sanction": {
    "objectType": "SanctionEvent",
    "primaryKey": "entityId"
  },
  "publish-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "entityId"
  },
  "mark-obligation-fulfilled": {
    "objectType": "ComplianceObligation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
