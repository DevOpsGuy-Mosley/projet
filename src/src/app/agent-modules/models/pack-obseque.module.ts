import { FormArray, FormControl, FormGroup } from "@angular/forms";
import { Files } from "./subscriptionDS";
import { PaymentMethod } from "./molo-molo.module";

export interface QuotePackObsequeFormsSteperForms {
  quoteCalculeForms: FormGroup<QuoteCalculeForms>;
  quoteSaveForms: FormGroup<QuoteSaveForms>;
}

export interface QuoteCalculeForms {
  periodicity: FormControl<string>;
  dateOfBirthInsured: FormControl<Date>;
  dateEffect: FormControl<Date>;
  insuredpersonsNumber: FormControl<number>;
  dateOfBirthSpouse: FormControl<Date>;
  hasAddSpouse: FormControl<string>;
}

export interface QuoteCalculeFormsData {
  periodicity: string;
  dateOfBirthInsured: Date;
  dateEffect: Date;
  insuredpersonsNumber: number;
  dateOfBirthSpouse: Date;
  hasAddSpouse: string;
}
export interface QuoteCalcule {
  periodicity: string;
  dateOfBirthInsured: string;
  dateEffect: string;
  insuredpersonsNumber: number;
  dateOfBirthSpouse: string;
  hasAddSpouse: string;
}

export interface QuoteSaveForms {
  formulaOption: FormControl<QuoteOption | null>;
}

export interface QuoteOption {
  value: number;
  title: string;
  capital: number;
  prime: number;
}

export interface SubscriptionPackObsequeForms {
  subscriberForms: FormGroup<SubscriberForms>;
  insuredMedicalQuestionnaireForms: FormGroup<InsuredMedicalQuestionnaireForms>;
  summaryForms: FormGroup<SummaryForms>;
  insuredInformationForms: FormGroup<InsuredInformationForms>;
  paymentForms: FormGroup<PaymentForms>;
}

export interface SubscriberForms {
  identityDocType: FormControl<string>;
  identityDoc: FormControl<Files>;
  subscriberFullname: FormControl<string>;
  subscriberPhone: FormControl<string>;
  subscriberEmail: FormControl<string>;
  subscriberPartNumber: FormControl<string>;
  subscriberDateOfBirth: FormControl<string>;
  subscriberProfesion: FormControl<string>;
}

export interface SubscriberFormsData {
  identityDocType: string;
  identityDoc: Files;
  subscriberFullname: string;
  subscriberPhone: string;
  subscriberEmail: string;
  subscriberPartNumber: string;
  subscriberDateOfBirth: string;
  subscriberProfesion: string;
}

export interface InsuredMedicalQuestionnaireForms {
  insuredSizes: FormControl<number | null>;
  insuredWeight: FormControl<number | null>;
  hasHeartHistory: FormControl<string>;
  seriousIllnesses: FormControl<string>;
  hasSeriousIllnesses: FormControl<string>;
  hasDiabetes: FormControl<string>;
  diabetesDisease: FormControl<string>;
  hasBronchopulmonaryDisease: FormControl<string>;
  bronchopulmonaryDisease: FormControl<string>;
  hasBloodDisease: FormControl<string>;
  bloodDisease: FormControl<string>;
  hasHepatitis: FormControl<string>;
  hepatitis: FormControl<string>;
  hasAllergiesAndAsthme: FormControl<string>;
  hasHeartProblems: FormControl<string>;
  heartProblems: FormControl<string>;
  hasGynecologicalDiseases: FormControl<string>;
  hasMetabolicDiseases: FormControl<string>;
  sincereResponse: FormControl<boolean>;
}

export interface SummaryForms
  extends SubscriberForms,
    InsuredMedicalQuestionnaireForms,
    InsuredInformationForms {
  sign: FormControl<string>;
  agreementTermsUse: FormControl<boolean>;
}

export interface InsuredInformationForms {
  insuredPersons: FormArray<InsuredPersonFormArray>;
}

export type InsuredPersonFormArray = FormGroup<InsuredPersonFormGroup>;

export interface InsuredPersonFormGroup {
  relationship: FormControl<string>;
  insuredFirstname: FormControl<string>;
  insuredLastname: FormControl<string>;
  insuredPhone: FormControl<string>;
  insuredBirthDate: FormControl<Date>;
}
export interface PaymentForms {
  totalAmountPayable: FormControl<number>;
  paymentPhone: FormControl<string>;
  paymentMethod: FormControl<PaymentMethod>;
}
