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

export const CUBIC_CAPACITIES = [
  { label: "C50", value: "C50" },
  { label: "cubicCapacity_C51_125", value: "C51_125" },
  { label: "cubicCapacity_C126_175", value: "C126_175" },
  { label: "cubicCapacity_CPLUS175", value: "CPLUS175" },
  { label: "cubicCapacity_TRICYCLE", value: "TRICYCLE" },
];

export const KEYENCRYPT = "mGGd4A0X5HZnu6IY9F0ZVKMTmaKOBKHf";

export const AGENT_QUOTE_STATUS = [
  { label: "", value: PersonalTitle.MISTER },
  { label: "miss", value: PersonalTitle.MISSES },
  { label: "ms", value: PersonalTitle.MISS },
];

export const SEGNORITIES = [
  { label: "for_1year", value: "ZERO_YEAR" },
  { label: "sinc_1year", value: "ONE_YEAR" },
  { label: "2year", value: "TWO_YEARS" },
  { label: "3year", value: "FOUR_YEARS" },
  { label: "4year", value: "CPLUS350" },
  { label: "5year", value: "FIVE_YEARS" },
  { label: "more_5yr", value: "MORE_THAN_FIVE_YEARS" },
];
export type PaymentMethodeType =
  | "MP001"
  | "MP002"
  | "MP003"
  | "MP003"
  | "MP004";

export const CHAP_CHAP_CONTRACT_DURATIONS = [
  { label: "mnth", value: "YEARLY", type: "12" },
];

export const CONTRACT_DURATIONS = [
  { label: "MONTH", value: "MONTHLY", type: 1 },
  { label: "QUARTERLY", value: "QUARTERLY", type: 3 },
  { label: "SEMESTERLY", value: "SEMESTERLY", type: 6 },
  { label: "YEARLY", value: "YEARLY", type: 12 },
];

export const CONTACT_ALLIANZ = ["+225 27 20 23 50 50", "+225 27 20 30 40 00"];

export const EMAIL_ALLIANZ = "saci-relationclient@sanlamallianz.com";

export const INSURED_QUALITIES = [
  { label: "tenant", value: "01" },
  { label: "owner_occupier", value: "02" },
  { label: "Non_occupant_owner", value: "03" },
];

export const ROOM_DESCRIPTION = [
  { label: "apartment", value: "Appartement" },
  { label: "single_groundFloor_villa", value: "single ground-floor villa" },
  { label: "duplex_villa", value: "Duplex villa" },
];

export const PARTS_NO = [
  { label: "1", value: 1 },
  { label: "2", value: 2 },
  { label: "3", value: 3 },
  { label: "4", value: 4 },
  { label: "5", value: 5 },
  { label: "6", value: 6 },
  { label: "7", value: 7 },
  { label: "8", value: 8 },
  { label: "9", value: 9 },
];

export function handlePersonlTitle(value: string) {
  const option: { [key: string]: string } = {
    MISTER: "mstr",
    MISSES: "miss",
    MISS: "ms",
  };

  return option[value];
}

export function handleIdentitiesDocuments(value: string) {
  const option: { [key: string]: string } = {
    ID001: "identiy_card",
    ID002: "identity_certificate",
    ID005: "residence_permit",
    ID006: "social_security_card",
    ID007: "bank_identifier_BIC",
    ID009: "DUNS_number",
    ID008: "company_identification",
    ID011: "National_supplier_ID",
    ID012: "industrial_classification",
    ID013: "nace",
    ID010: "National_tax_ID",
    ID014: "legal_identity_ID",
    ID015: "International_maritime_organization",
    ID097: "International_maritime_organization",
    ID098: "Other",
    ID099: "No_information",
  };

  return option[value];
}

export const FILES = { content: "", doctype: 0, name: "" };

export const PAYMENT_FREQUENCY = [
  { label: "WEEKLY", value: "WEEKLY", type: 0 },
  { label: "MONTHLY", value: "MONTHLY", type: 1 },
  { label: "QUARTERLYs", value: "QUARTERLY", type: 3 },
  { label: "SEMI_ANNUAL", value: "SEMESTERLY", type: 6 },
  { label: "ANNUAL", value: "YEAANNUALRLY", type: 12 },
];

export const QUOTATION_AMOUNTS = [
  { label: "500 F CFA", value: 500 },
  { label: "2 000 F CFA", value: 2000 },
  { label: "5 000 F CFA", value: 5000 },
  { label: "10 00 F CFA", value: 10000 },
  { label: "20 000 F CFA", value: 20000 },
];

export const INSUREDS_TYPE = [
  { label: "YOURSELF", value: "YOURSELF" },
  { label: "MOTHER", value: "MOTHER" },
  { label: "FATHER", value: "FATHER" },
  { label: "Mother_in_law", value: "MOTHER_IN_LAW" },
  { label: "Father_in_law", value: "FATHER_IN_LAW" },
  { label: "Wife", value: "Wife" },
  { label: "Husband", value: "Husband" },
];
