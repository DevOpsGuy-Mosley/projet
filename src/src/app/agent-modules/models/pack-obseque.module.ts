import { FormControl, FormGroup } from "@angular/forms";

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
