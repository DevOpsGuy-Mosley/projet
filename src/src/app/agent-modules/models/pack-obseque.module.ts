import { FormControl, FormGroup } from "@angular/forms";

export interface QuotePackObsequeFormsSteperForms {
  quoteCalculeForms: FormGroup<QuoteCalculeForms>;
}

export interface QuoteCalculeForms {
  periodicity: FormControl<string>;
  dateOfBirthInsured: FormControl<Date>;
  dateEffect: FormControl<Date>;
  insuredpersonsNumber: FormControl<number>;
  dateOfBirthSpouse: FormControl<Date>;
  hasAddSpouse: FormControl<string>;
}
