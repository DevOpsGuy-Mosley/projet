import { FormControl, FormGroup } from "@angular/forms";

export interface QuotesMoloMoloCalcQuoteDTO {
  deathBenefit: string;
  paymentFrequecy: string;
  contractTime: number;
  effectiveDate: string;
  deathPremium: number;
  option: string;
}

export interface QuotesSaveQuoteDTO {
  productCode: number;
  email: string;
  productName: string;
  planName: string;
  planCode: number;
  quoteData: MoloMoloQuoteDate;
}

export interface QuotesSaveQuoteResponse {
  quoteID: number;
  apiStatus: boolean;
}

export interface MoloMoloQuoteDate {
  deathBenefit: number;
  deathPremium: number;
  capitalGuaranteedWithRate: number;
  rate: string;
  totalamount: number;
  montantParEcheance: number;
  nombreEcheances: number;
  endContractTime: string;
  option: number;
  paymentFrequecy: number;
  effectiveDate: string;
  contractTime: number;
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
