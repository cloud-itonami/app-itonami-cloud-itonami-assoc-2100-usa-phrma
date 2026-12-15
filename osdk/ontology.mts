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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-2100-usa-phrma under ADR-2608130100 and ADR-0093.",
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

export const objPharmaRegulatoryRule = defineObject({
  apiName: "PharmaRegulatoryRule",
  displayName: "PhRMA Regulatory Rule",
  pluralDisplayName: "PhRMA Regulatory Rules",
  description: "A self-regulatory rule published by PhRMA governing pharmaceutical manufacturing, labeling, or promotion practices.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberCompany = defineObject({
  apiName: "MemberCompany",
  displayName: "PhRMA Member Company",
  pluralDisplayName: "PhRMA Member Companys",
  description: "A pharmaceutical manufacturer or research organization that is a member of PhRMA.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    companyName: str(),
    headquartersState: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualRevenueUsd: dbl(),
    isActiveMember: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation arising from a regulatory rule that a member company must fulfill.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    obligationCode: str(),
    obligationDescription: str(),
    dueDate: ts(),
    severityLevel: str(),
    isFulfilled: bool(),
    estimatedCostUsd: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditEvidenceRecord = defineObject({
  apiName: "AuditEvidenceRecord",
  displayName: "Audit Evidence Record",
  pluralDisplayName: "Audit Evidence Records",
  description: "Documented evidence submitted by a member company to demonstrate compliance with a regulatory rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceType: str(),
    submissionDate: ts(),
    documentUrl: str(),
    reviewStatus: str(),
    reviewerId: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSanctionEvent = defineObject({
  apiName: "SanctionEvent",
  displayName: "Sanction Event",
  pluralDisplayName: "Sanction Events",
  description: "An enforcement action or sanction imposed on a member company for non-compliance with PhRMA rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sanctionType: str(),
    issuedDate: ts(),
    fineAmountUsd: dbl(),
    isResolved: bool(),
    resolutionDate: ts(),
    appealable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevision = defineObject({
  apiName: "RuleRevision",
  displayName: "Rule Revision",
  pluralDisplayName: "Rule Revisions",
  description: "A specific revision or amendment to an existing PhRMA regulatory rule.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionNumber: int(),
    revisionDate: ts(),
    changeSummary: str(),
    authorId: str(),
    isPubliclyAvailable: bool(),
    supersedesRevisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberCompanyObligation = defineLink({
  apiName: "memberCompanyObligation",
  one: {
    object: objMemberCompany,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberCompany",
      displayName: "memberCompany",
      pluralDisplayName: "memberCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkObligationRule = defineLink({
  apiName: "obligationRule",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRules",
      displayName: "sourceRules",
      pluralDisplayName: "sourceRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmaRegulatoryRule,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEvidenceObligation = defineLink({
  apiName: "evidenceObligation",
  one: {
    object: objAuditEvidenceRecord,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "obligation",
      displayName: "obligation",
      pluralDisplayName: "obligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSanctionMemberCompany = defineLink({
  apiName: "sanctionMemberCompany",
  one: {
    object: objSanctionEvent,
    metadata: {
      apiName: "sanctions",
      displayName: "sanctions",
      pluralDisplayName: "sanctions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberCompany,
    metadata: {
      apiName: "sanctionedCompany",
      displayName: "sanctionedCompany",
      pluralDisplayName: "sanctionedCompany",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevisionParentRule = defineLink({
  apiName: "revisionParentRule",
  one: {
    object: objRuleRevision,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPharmaRegulatoryRule,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNewRule = defineCreateObjectAction({
  objectType: objPharmaRegulatoryRule,
  apiName: "register-new-rule",
  displayName: "Register New Regulatory Rule",
  description: "Registers a new PhRMA self-regulatory rule into the catalog with initial metadata and effective date.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitComplianceEvidence = defineCreateObjectAction({
  objectType: objAuditEvidenceRecord,
  apiName: "submit-compliance-evidence",
  displayName: "Submit Compliance Evidence",
  description: "Allows a member company to submit documentary evidence demonstrating compliance with a specific obligation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceType: reqStr(),
    submissionDate: reqTs(),
    documentUrl: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueSanction = defineCreateObjectAction({
  objectType: objSanctionEvent,
  apiName: "issue-sanction",
  displayName: "Issue Sanction",
  description: "Records a formal sanction or enforcement action against a member company for rule non-compliance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sanctionType: reqStr(),
    issuedDate: reqTs(),
    fineAmountUsd: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRuleRevision = defineCreateObjectAction({
  objectType: objRuleRevision,
  apiName: "publish-rule-revision",
  displayName: "Publish Rule Revision",
  description: "Publishes a new revision of an existing regulatory rule, superseding the prior version.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionNumber: reqInt(),
    revisionDate: reqTs(),
    changeSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkObligationFulfilled = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "mark-obligation-fulfilled",
  displayName: "Mark Obligation Fulfilled",
  description: "Marks a compliance obligation as fulfilled after verified evidence has been reviewed and approved.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    obligationCode: reqStr(),
    obligationDescription: reqStr(),
    dueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
