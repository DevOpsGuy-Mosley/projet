import {
  MoloMoloOption,
  MoloMoloQuoteCalculePlan,
  PeriodicityLife,
  RelationshipCode,
} from "&app/agent-modules/models/molo-molo.module";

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
  LEGALOWNERS: "legal_owners",
  OTHER: "other_to_specify",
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

export const QUOTES_TABLE_COLUNMS = [
  { field: "firstnameBeneficiary", header: "fst_name", columnFilter: false },
  { field: "lastnameBeneficiary", header: "lst_name", columnFilter: false },
  { field: "birthdateBeneficiary", header: "dob", columnFilter: false },
  {
    field: "idCardTypeBeneficiary",
    header: "id_card_type",
    columnFilter: false,
  },
  { field: "idNumberBeneficiary", header: "id_number", columnFilter: false },
  { field: "phoneBeneficiary", header: "ph_no", columnFilter: false },
  { field: "relationship", header: "relationship", columnFilter: false },
  {
    field: "percentage",
    header: "beneficiary_percentage",
    columnFilter: false,
  },
  {
    field: "actions",
    header: "Ations",
    columnFilter: false,
  },
];

export const CONTRAT_EVOLUTION_TABLE_COLUNMS = [
  { field: "annee", header: "year", columnFilter: false },
  {
    field: "cumulCotisationsBrutes",
    header: "contribution",
    columnFilter: false,
  },
  {
    field: "epargneConstituee",
    header: "built_up_savings",
    columnFilter: false,
  },
  {
    field: "valeurRachat",
    header: "surrender_value",
    columnFilter: false,
  },
];

export const QUOTES_TABLE_CLICKABLE_FIELDS = ["edit", "remove"];

export const CONTRAT_EVOLUTION_TABLE_DATA = [
  {
    year: 1,
    contributions: 1200,
    builtUpSaving: 1000,
    surrenderValue: 800,
  },
  {
    year: 2,
    contributions: 2400,
    builtUpSaving: 2000,
    surrenderValue: 1600,
  },
  {
    year: 3,
    contributions: 3600,
    builtUpSaving: 3000,
    surrenderValue: 2400,
  },
  {
    year: 4,
    contributions: 4800,
    builtUpSaving: 4000,
    surrenderValue: 3200,
  },
  {
    year: 5,
    contributions: 6000,
    builtUpSaving: 5000,
    surrenderValue: 4000,
  },
];

export const DEFAULT_DATE_FORMAT = "dd/MM/yyyy";

export const QUOTES_MOLO_MOLO_CALCULATE = {
  quoteID: 120,
  cotationNo: "DP279437QMM",
  cumulCotisationsBrutes: 500000,
  cumulEpargneGarantie: 500000,
  capitalDeces: 150000,
  primeDeces: 3600,
  effectiveDate: "2025-06-14",
  deathPremium: 50000,
  age: 35,
  rate: "3.5%",
  option: MoloMoloOption.Standard,
  periodicity: PeriodicityLife.MONTHLY,
  contractTime: 3,
  garanties: "",
  finCarence: "2026-01-31T00:00:00",
  fraisDadhesion: "3000",
  moCommission: {
    canal: "",
    numeroPayment: "",
    codeAgent: "",
    isChapChapPayment: true,
    isPayable: true,
    nomAgent: "",
    taux: "",
    comPayer: 1000,
  },
  evolutionContrat: [
    {
      annee: 1,
      cumulCotisationsBrutes: 39000,
      epargneConstituee: 36597,
      valeurRachat: 34767,
    },
    {
      annee: 2,
      cumulCotisationsBrutes: 78000,
      epargneConstituee: 74417,
      valeurRachat: 70696,
    },
    {
      annee: 3,
      cumulCotisationsBrutes: 117000,
      epargneConstituee: 113503,
      valeurRachat: 107828,
    },
  ],
};

export const RELATIONS_SHIP_CODE = [
  { value: RelationshipCode.Mother, label: "mother" },
  { value: RelationshipCode.Father, label: "father" },
  { value: RelationshipCode.Sister, label: "sister" },
  { value: RelationshipCode.Brother, label: "brother" },
  { value: RelationshipCode.Aunt, label: "aunt" },
  { value: RelationshipCode.Uncle, label: "uncle" },
  { value: RelationshipCode.FemaleCousin, label: "f_cousin" },
  { value: RelationshipCode.Cousin, label: "cousin" },
  { value: RelationshipCode.Grandmother, label: "g_mother" },
  { value: RelationshipCode.Grandfather, label: "g_father" },
  { value: RelationshipCode.Wife, label: "wife" },
  { value: RelationshipCode.Husband, label: "husband" },
  { value: RelationshipCode.Daughter, label: "daughter" },
  { value: RelationshipCode.Son, label: "son" },
  { value: RelationshipCode.Niece, label: "niece" },
  { value: RelationshipCode.Nephew, label: "nephew" },
  { value: RelationshipCode.Granddaughter, label: "g_daughter" },
  { value: RelationshipCode.Grandson, label: "g_son" },
  { value: RelationshipCode.Other, label: "Other" },
];

export const PACK_OBSEQUE_OPTIONS = [
  { value: 1, title: "Option 1", capital: 1000000, prime: 23360 },
  { value: 2, title: "Option 2", capital: 500000, prime: 11680 },
  { value: 3, title: "Option 3", capital: 300000, prime: 7010 },
];
