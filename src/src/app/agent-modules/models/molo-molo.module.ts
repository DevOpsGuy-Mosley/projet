import { FormControl, FormGroup } from "@angular/forms";

export interface QuotesMoloMoloCalcQuoteDTO {
  periodicity: string;
  quoteAmount: number;
  insuredType: MoloMoloInsuredType;
  insuredName: string;
  insuredDOB: string;
  contractTime: number;
  effectiveDate: string;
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
