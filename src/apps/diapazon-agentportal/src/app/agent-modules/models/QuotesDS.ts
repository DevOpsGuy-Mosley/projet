import { Beneficiary, Errors } from "./commonDS";
import { LifeQuoteCalcResponseValues } from "./LifeQuoteCalcDS";
import { LifeQuoteProtectaresp } from "./LifeQuoteCalcProtDS";
import { SaveApaQuoteCalcValuesReq } from "./NonLifeQuoteDs";

export interface QuoteDetailsResp {
  quoteDetails: QuoteDetails[];
  apiStatus: boolean;
  apiErrorDtls?: ApiErrorDtls;
  totalquoteCount: number;
  activequoteCount: number;
  expiredquoteCount: number;
  expiringquoteCount: number;
  convertedquoteCount: number;
}
export interface PaidQuoteDetailsResp {
  quoteDetails: PaidQuotesByAgentDetails[];
  apiStatus: boolean;
  apiErrorDtls?: ApiErrorDtls;
  totalquoteCount: number;
  activequoteCount: number;
  expiredquoteCount: number;
  expiringquoteCount: number;
  convertedquoteCount: number;
}

export interface AgentQuotes {
  activequoteCount: number;
  apiErrorDtls: ApiErrorDtls;
  apiStatus: boolean;
  convertedquoteCount: number;
  expiredquoteCount: number;
  expiringquoteCount: number;
  quoteDetails: QuoteDetails[];
  totalquoteCount: number;
}

export interface ApiErrorDtls {
  actualError: string;
  errorrCode: number;
  errorrMessage: string;
  errorrTitle: string;
}
export interface QuoteDetails {
  quoteID: number;
  customerID: number;
  customerName: string;
  productName: string;
  productCode: number;
  quoteNumber: string;
  createdDate: string;
  guaranteedCapital: string;
  birthDate: string;
  contratNumber: string;
  emailID: string;
  expirationDate: string;
  orderId: string;
  status: string;
}

export interface QuoteDetailsReq {
  agentCode: string;
}

export interface ViewLifeQuotesReq {
  quoteid: string;
  customerid: string;
  customerEmail: string;
  agentcode?: string;
}

export enum PaymentPeriodicity {
  CALCULE = 0,
  MONTHLY = 1,
  QUARTERLY = 3,
  BIANNUAL = 6,
  YEARLY = 12,
}
export interface SelectValues {
  label: string;
  value: string;
}

export enum PersonalTitle {
  MISS = "MISS",
  MISSES = "MISSES",
  MISTER = "MISTER",
}
export enum IdentityDocuments {
  IDENTITY_CARD = "ID001",
  IDENTITY_CERTIFICATE = "ID002",
  DRIVING_LICENCESES = "ID003",
  PASSPORT = "ID004",
  RESIDENCE_PERMIT = "ID005",
  SOCIAL_SECURITY_CARD = "ID006",
  BANK_IDENTIFIER_BIC = "ID007",
  COMPANY_IDENTIFICATION = "ID008",
  DUNS_NUMBER = "ID009",
  NATIONAL_TAX_ID = "ID010",
  NATIONAL_SUPPELIER_ID = "ID011",
  INDUSTRIAL_CLASSIFICATION = "ID012",
  NACE = "ID013",
  LEGAL_IDENTITY_ID = "ID014",
  INTERNAL_MARITIME_ORG = "ID015",
  NO_PART = "ID097",
  OTHER = "ID098",
  NO_INFO = "ID099",
}
export interface ViewLifeQuoteResp {
  productcode: string;
  plancode: string;
  lifeQuoteCalcObj: LifeQuoteCalcResponseValues;
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface ViewapaQuoteResp {
  productcode: string;
  plancode: string;
  quoteid: string;
  apaquoteValuesObj: SaveApaQuoteCalcValuesReq;
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface ViewprotectaQuoteResp {
  productcode: string;
  plancode: string;
  protectaCalcObjresp: LifeQuoteProtectaresp;
  apistatus: boolean;
  apiErrorDtls: Errors;
}

export interface BuySummaryForms {
  benfFormControl: string;
  agentFormControl: string;
  sign: string;
  paymntfreqFormControl: string;
  iddocFormControl: string;
  docnoFormControl: string;
  genderFormControl: string;
  title: string;
  lastnameFormControl: string;
  firstnameFormControl: string;
  weightFormControl: number;
  heightFormControl: number;
  iddocumentNameRecto: string;
  iddocumentNameVerso: string;
  accptFormControl: boolean;
}

export interface PersonalInfoForms {
  personalInfoForms: File;
  iddocumentNameRecto: { content: string; name: string };
  iddocumentNameVerso: { content: string; name: string };
  title: string;
  iddoc: string;
  docno: string;
  gender: string;
  firstname: string;
  lastname: string;
}

export interface PaySummaryForms {
  amtFormControl(amtFormControl: any): unknown;
  reeciptidFormControl: string;
  paymentmethodFormControl: any;
  reeciptid: string;
  totamt: string;
  paymnt: string;
  paymentmethod: string;
  agencycode: string;
  phoneNo?: string;
  offername: string;
}

export interface HealthDetailsForms {
  numWeight: number;
  numHeight: number;
  ddnHeartDisease: string;
  arhealthresp: {
    questionCode: string;
    answer: boolean;
    comment: string;
  }[];
}

export interface BeneficiaryInfoForms {
  beneficiary: string;
  beneficiariesData: Beneficiary[];
}

export enum MobileTypePayment {
  Moov = "MOOV",
  ORANGE = "ORANGE",
  MTN = "MTN",
  WAVE = "WAVE",
}

export interface PaidQuotesByAgentDetails {
  createdDate: string;
  customerID: number;
  customerName: string;
  expirationDate: string;
  guaranteedCapital: string;
  orderId: string;
  productCode: number;
  productName: string;
  quoteID: number;
  quoteNumber: string;
  status: string;
  emailID: string;
  birthDate: string;
  contratNumber: string;
}

export enum QuoteStatus {
  PENDING = "0", // en cours
  BUY_WITHOUT_CONTRAT = "1", // payer sans contrat
  BUY_WITH_CONTRAT = "2", // payer avec contrat
  EXPIRED = "3",
  ALL = "ALL",
  ACTIVE = "ACTIVE",
}
