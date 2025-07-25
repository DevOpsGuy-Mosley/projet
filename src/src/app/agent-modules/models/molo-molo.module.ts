import { FormArray, FormControl, FormGroup } from "@angular/forms";
import { BuypolicyDocuments, Files } from "./subscriptionDS";

export interface QuotesMoloMoloCalcQuoteDTO {
  deathBenefit: string;
  paymentFrequecy: PeriodicityLifeKey;
  contractTime: number;
  effectiveDate: string;
  deathPremium: number;
  option: MoloMoloOptionKey;
}

export interface QuotesSaveQuoteDTO {
  productCode: number;
  email: string;
  productName: string;
  planName: string;
  planCode: number;
  quoteData: MoloMoloQuoteData;
}
export interface ViewsQuotesDTO {
  quoteid: string;
}

export interface QuotesSaveQuoteResponse {
  quoteID: number;
  apiStatus: boolean;
}

export interface SaveBeforePaymentResponse {
  details: {
    orderID: string;
    ussdMtn: string;
    ussdOrange: string;
  };
}

export interface MoloMoloQuoteData {
  quoteID: number;
  cotationNo: string;
  cumulCotisationsBrutes: number;
  cumulEpargneGarantie: number;
  effectiveDate: string;
  capitalDeces: number;
  primeDeces: number;
  deathPremium: number;
  age: number;
  rate: string;
  comPayer: number;
  option: MoloMoloOption;
  periodicity: PeriodicityLife;
  contractTime: number;
  moCommission: MoCommission;
  garanties: string;
  finCarence: string;
  fraisDadhesion: string;
  evolutionContrat: EvolutionContrat[];
}

export interface QuotesQuoteData {
  saveQuoteReqObj: MoloMoloQuoteData;
}

export interface MoCommission {
  canal: string;
  numeroPayment: string;
  codeAgent: string;
  isChapChapPayment: boolean;
  isPayable: boolean;
  nomAgent: string;
  taux: string;
  comPayer: number;
}

export interface EvolutionContrat {
  annee: number;
  cumulCotisationsBrutes: number;
  epargneConstituee: number;
  valeurRachat: number;
}

export enum MoloMoloOption {
  Standard,
  Medium,
  VIP,
  VVIP,
}

export enum PeriodicityLife {
  WEEKLY = 0,
  MONTHLY = 1,
  QUARTERLY = 2,
  BIANNUAL = 3,
  YEARLY = 4,
}

export type MoloMoloOptionKey = keyof typeof MoloMoloOption;

// This type will be: "WEEKLY" | "MONTHLY" | "QUARTERLY" | "BIANNUAL" | "YEARLY"
export type PeriodicityLifeKey = keyof typeof PeriodicityLife;

export enum PERIODICITY_MOLO_MOLO {
  WEEKLY = "WEEKLY",
  MONTHLY = "MONTHLY",
  QUARTERLY = "QUARTERLY",
  BIANNUAL = "BIANNUAL",
  YEARLY = "YEARLY",
  DEFAULT = "",
}

export enum OPTION_MOLO_MOLO {
  Standard = "Standard",
  Medium = "Medium",
  VIP = "VIP",
  VVIP = "VVIP",
  DEFAULT = "",
}
export enum BeneficiaireType {
  LEGAL = "LEGAL",
  AUTRES = "AUTRES",
}

export enum MoloMoloInsuredType {
  YOURSELF = "YOURSELF",
  MOTHER = "MOTHER",
  FATHER = "FATHER",
  MOTHER_IN_LAW = "MOTHER_IN_LAW",
  FATHER_IN_LAW = "FATHER_IN_LAW",
  WIFE = "Wife",
  HUSBAND = "Husband",
}

export interface QuoteMoloMoloFormsSteperForms {
  moloMoloQuoteCalculeForms: FormGroup<MoloMoloQuoteCalculeForms>;
}

export interface MoloMoloQuoteCalculeForms {
  periodicity: FormControl<string>;
  contractDuration: FormControl<string>;
  dateEffect: FormControl<string>;
  option: FormControl<string>;
  periodicPremium: FormControl<string>;
  deathBenefit: FormControl<string>;
}

export interface MoloMoloQuoteCalculeFormsData {
  periodicity: string;
  contractDuration: string;
  dateEffect: string;
}

export interface MoloMoloQuoteCalculePlan {
  formule: string;
  hebdomadaire: string;
  mensuelle: string;
  trimestrielle: string;
  semestrielle: string;
  annuelle: string;
}

export interface SubscriptionMoloMoloForms {
  emailExistForm: FormGroup<EmailExistForm>;
  moloMoloInsuredForms: FormGroup<MoloMoloInsuredForms>;
  beneficiaryForms: FormGroup<BeneficiaryForms>;
  sommaryForms: FormGroup<SommaryForms>;
  moloPaymentForms: FormGroup<MoloPaymentForms>;
}

export interface EmailExistForm {
  email: FormControl<string>;
}

export interface MoloMoloInsuredForms {
  customerID: FormControl<string>;
  firstname: FormControl<string>;
  lastname: FormControl<string>;
  birthdate: FormControl<string>;
  birthplace: FormControl<string>;
  phone: FormControl<string>;
  matrimonialstatus: FormControl<string>;
  idCardType: FormControl<string>;
  idNumber: FormControl<string>;
  gender: FormControl<string>;
  address: FormControl<string>;
  postalAddress: FormControl<string>;
  accountNumber: FormControl<number>;
  agentCode: FormControl<string>;
  profession: FormControl<string>;
  employer: FormControl<string>;
  rib: FormControl<string>;
  idDiapazon: FormControl<string>;
  uploadIdDocument: FormControl<Files>;
}

export interface BeneficiaryForms {
  beneficiaryType: FormControl<string>;
  beneficiaries: FormArray<BeneficiaryFormGroup>;
}

export type BeneficiaryFormGroup = FormGroup<BeneficiaryFormsContent>;

export interface BeneficiaryFormsContent {
  percentage: FormControl<number>;
  firstnameBeneficiary: FormControl<string>;
  lastnameBeneficiary: FormControl<string>;
  birthdateBeneficiary: FormControl<string>;
  idCardTypeBeneficiary: FormControl<string>;
  idNumberBeneficiary: FormControl<string>;
  phoneBeneficiary: FormControl<string>;
  email: FormControl<string>;
  gender: FormControl<Gender>;
  relationship: FormControl<RelationshipCode>;
  uploadIdDocumentBeneficiary: FormControl<Files>;
}

export interface MoloPaymentForms {
  cumulativeContributionsAmount: FormControl<number>;
  totalAmountPayable: FormControl<number>;
  paymentPhoneNumber: FormControl<string>;
  paymentMethod: FormControl<PaymentMethod>;
}
export interface MoloPaymentFormsData {
  cumulativeContributionsAmount: number;
  totalAmountPayable: number;
  paymentPhoneNumber: string;
  paymentMethod: PaymentMethod;
}

export interface SommaryForms
  extends EmailExistForm,
    MoloMoloInsuredForms,
    BeneficiaryForms {
  sign: FormControl<string>;
}

export interface EmailExistFormData {
  email: string;
}
export interface MoloMoloInsuredFormsData {
  customerID: string;
  firstname: string;
  lastname: string;
  birthdate: string;
  birthplace: string;
  phone: string;
  matrimonialstatus: string;
  idCardType: string;
  idNumber: string;
  gender: string;
  address: string;
  postalAddress: string;
  accountNumber: number;
  agentCode: string;
  profession: string;
  employer: string;
  rib: string;
  idDiapazon: string;
  uploadIdDocument: Files;
}

export interface BeneficiaryFormsData {
  beneficiaryType: string;
  beneficiaries: BeneficiaryFormsContentData[];
}
export interface BeneficiaryFormsContentData {
  firstnameBeneficiary: string;
  lastnameBeneficiary: string;
  birthdateBeneficiary: string;
  idCardTypeBeneficiary: string;
  idNumberBeneficiary: string;
  phoneBeneficiary: string;
  percentage: number;
  email: string;
  gender: Gender;
  relationship: RelationshipCode;
  uploadIdDocumentBeneficiary: Files;
}

export interface SommaryFormsData
  extends EmailExistFormData,
    MoloMoloInsuredFormsData,
    BeneficiaryFormsData {
  sign: string;
}

export interface SubscriptionPaymentData {
  paymentID: string;
  amount: number;
  date: string;
  channelCode: string;
  status: string;
}

export interface SubscriptionBeneficiaryData {
  gender: Gender;
  firstname: string;
  lastname: string;
  birthdate: string;
  relationshipCode: RelationshipCode;
  percentageOfDistribution: number;
  phone: string;
  email: string;
  lienFiliation: string;
  tauxCapital: string;
}

export interface SubscriptionData {
  subscriptionType: string;
  representativeAgentCode: string;
  option: MoloMoloOptionKey;
  periodicite: PeriodicityLifeKey;
  dateEffet: string;
  contributionAmount: number;
  insuredFirstName: string;
  insuredLastName: string;
  insuredPhone: string;
  customerEmail: string;
  typeBeneficiaire: BeneficiaireType;
  sign: string;
  beneficiaries: SubscriptionBeneficiaryData[];
  payment: SubscriptionPaymentData;
  insured?: MoloMoloInsuredFormsData;
}

export interface MoloMoloSaveBeforePaymentDto {
  ProductCode: number;
  quoteID: string;
  buypolicyDocuments: BuypolicyDocuments;
  saveQuoteReqObj: MoloMoloQuoteData;
  inputMoloMoloSubscription: SubscriptionData;
}

export enum PaymentMethod {
  ORANGE = "ORANGE",
  MTN = "MTN",
  WAVE = "WAVE",
  MOOV = "MOOV",
  BANCK = "BANCK",
  UNKNOWN = "",
}
export enum RelationshipCode {
  Mother = "R001",
  Father = "R002",
  Sister = "R003",
  Brother = "R004",
  Aunt = "R005",
  Uncle = "R006",
  FemaleCousin = "R007",
  Cousin = "R008",
  Grandmother = "R009",
  Grandfather = "R010",
  Wife = "R011",
  Husband = "R012",
  Daughter = "R013",
  Son = "R014",
  Niece = "R015",
  Nephew = "R016",
  Granddaughter = "R017",
  Grandson = "R018",
  Other = "R019",
  Default = "",
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  DEFAULT = "",
}
