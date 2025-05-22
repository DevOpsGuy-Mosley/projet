import { MoloMoloQuoteCalculePlan } from "&app/agent-modules/models/molo-molo.module";

export const QUOTATION_AMOUNTS = [
  { label: "750 F CFA", value: 750 },
  { label: "1 500 F CFA", value: 1500 },
  { label: "2 400 F CFA", value: 2400 },
  { label: "5 00 F CFA", value: 10000 },
  // { label: "20 000 F CFA", value: 20000 },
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

export const MOLO_MOLO_QUOTE_OPTIONS = [
  { label: "Standard", value: "Standard" },
  { label: "Medium", value: "Medium" },
  { label: "VIP", value: "VIP" },
  { label: "VVIP", value: "VVIP" },
];

export const PAYMENT_FREQUENCY = [
  { label: "WEEKLY", value: "WEEKLY", type: 0 },
  { label: "MONTHLY", value: "MONTHLY", type: 1 },
  { label: "QUARTERLYs", value: "QUARTERLY", type: 3 },
  { label: "SEMI_ANNUAL", value: "BIANNUAL", type: 6 },
  { label: "ANNUAL", value: "YEARLY", type: 12 },
];

export const MOLOMOLO_QUOTE_CALCULE_PLAN: MoloMoloQuoteCalculePlan[] = [
  {
    formule: "Standard",
    hebdomadaire: "750",
    mensuelle: "3000",
    trimestrielle: "9000",
    semestrielle: "18000",
    annuelle: "36000",
  },
  {
    formule: "Medium",
    hebdomadaire: "1500",
    mensuelle: "6000",
    trimestrielle: "18000",
    semestrielle: "36000",
    annuelle: "72000",
  },
  {
    formule: "VIP",
    hebdomadaire: "2500",
    mensuelle: "10000",
    trimestrielle: "30000",
    semestrielle: "60000",
    annuelle: "120000",
  },
  {
    formule: "VVIP",
    hebdomadaire: "5000",
    mensuelle: "20000",
    trimestrielle: "60000",
    semestrielle: "120000",
    annuelle: "240000",
  },
];

export const DEATH_BENEFIT_PLAN = [
  {
    formule: "Standard",
    capitalDeces: 150000,
    primeDecesAnnuelle: 1200,
  },
  {
    formule: "Medium",
    capitalDeces: 300000,
    primeDecesAnnuelle: 2400,
  },
  {
    formule: "VIP",
    capitalDeces: 500000,
    primeDecesAnnuelle: 4000,
  },
  {
    formule: "VVIP",
    capitalDeces: 1000000,
    primeDecesAnnuelle: 8000,
  },
];

export const BENEFICIARY_TYPE_LABELS: Record<string, string> = {
  SpouseChildrenBornUnborn: "molo_molo_beneficiary_type01",
  ChildrenBornUnborn: "molo_molo_beneficiary_Born_and_unborn",
  OtherToSpecify: "other_to_specify",
};

export const GENDER_LABELS: Record<string, string> = {
  Female: "female",
  Male: "male",
};

export const MATRIMONIAL_STATUS_LABELS: Record<string, string> = {
  Single: "single",
  Married: "married",
  Divorced: "divorced",
};
export const ID_CARD_TYPE_LABELS: Record<string, string> = {
  CNI: "CNI",
  ATTESTATION: "identification_certificate",
  PASSPORT: "passeport",
  NON_DEFINI: "Other",
};
