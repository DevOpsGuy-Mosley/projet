import {
  IdentityDocuments,
  PersonalTitle,
  SelectValues,
} from "&app/agent-modules/models";

export const AMOUN_TO_CLOSE_SUBSCRIPTION = 3000000;

export const IDENTITY_DOCUMENTS: SelectValues[] = [
  { label: "identiy_card", value: IdentityDocuments.IDENTITY_CARD },
  {
    label: "identity_certificate",
    value: IdentityDocuments.IDENTITY_CERTIFICATE,
  },
  { label: "residence_permit", value: IdentityDocuments.RESIDENCE_PERMIT },
  { label: "passport", value: IdentityDocuments.PASSPORT },
  {
    label: "social_security_card",
    value: IdentityDocuments.SOCIAL_SECURITY_CARD,
  },
  {
    label: "bank_identifier_BIC",
    value: IdentityDocuments.BANK_IDENTIFIER_BIC,
  },
  { label: "DUNS_number", value: IdentityDocuments.DUNS_NUMBER },
  {
    label: "company_identification",
    value: IdentityDocuments.COMPANY_IDENTIFICATION,
  },
  {
    label: "National_supplier_ID",
    value: IdentityDocuments.NATIONAL_SUPPELIER_ID,
  },
  {
    label: "industrial_classification",
    value: IdentityDocuments.INDUSTRIAL_CLASSIFICATION,
  },
  { label: "nace", value: IdentityDocuments.NACE },
  { label: "National_tax_ID", value: IdentityDocuments.NATIONAL_TAX_ID },
  { label: "legal_identity_ID", value: IdentityDocuments.LEGAL_IDENTITY_ID },
  {
    label: "International_maritime_organization",
    value: IdentityDocuments.INTERNAL_MARITIME_ORG,
  },
  { label: "no_part", value: IdentityDocuments.NO_PART },
  { label: "Other", value: IdentityDocuments.OTHER },
  { label: "No_information", value: IdentityDocuments.NO_INFO },
  {
    label: "company_identification",
    value: IdentityDocuments.COMPANY_IDENTIFICATION,
  },
];

export const PERSONAL_TITLE = [
  { label: "mstr", value: PersonalTitle.MISTER },
  { label: "miss", value: PersonalTitle.MISSES },
  { label: "ms", value: PersonalTitle.MISS },
];

export const PAYMENT_METHODS = [
  { value: "MP001", label: "MOBILE MONEY", type: 0 },
  // { value: "MP001", label: "YUP", type: 1 },
  // { value: "MP002", label: "VISA", type: 2 },
  // { value: "MP003", label: "MASTER", type: 3 },
  // { value: "MP003", label: "CHEQUE", type: 3 },
  // { value: "MP004", label: "ESPECE", type: 4 },
];

export const KEYENCRYPT = "mGGd4A0X5HZnu6IY9F0ZVKMTmaKOBKHf";

export const AGENT_QUOTE_STATUS = [
  { label: "", value: PersonalTitle.MISTER },
  { label: "miss", value: PersonalTitle.MISSES },
  { label: "ms", value: PersonalTitle.MISS },
];
