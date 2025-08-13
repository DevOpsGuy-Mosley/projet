import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { PAYMENT_FREQUENCY } from "&app/@shares/constants/molo-molo";
import {
  QuoteCalculeFormsData,
  QuotePackObsequeFormsSteperForms,
} from "&app/agent-modules/models/pack-obseque.module";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Inject, Input, Output } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatChipsModule } from "@angular/material/chips";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-quote-pack-obseque-calcule-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    TranslateModule,
    MatOptionModule,
    MatSelectModule,
    MatDatepickerModule,
    MatDatepickerModule,
    MatRadioModule,
    MatStepperModule,
    MatChipsModule,
  ],
  templateUrl: "./quote-pack-obseque-calcule-forms.component.html",
  styleUrl: "./quote-pack-obseque-calcule-forms.component.scss",
})
export class QuotePackObsequeCalculeFormsComponent {
  @Input() quotePackObsequeForms: FormGroup<QuotePackObsequeFormsSteperForms>;
  maxiDate: Date = new Date();
  effectiveDateMinDate: Date = new Date();
  paymentFrequencies = PAYMENT_FREQUENCY;

  @Output() handleAfterCalculate: EventEmitter<QuoteCalculeFormsData> =
    new EventEmitter<QuoteCalculeFormsData>();

  constructor(
    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
    public validateDateOfBirthService: ValidateDateOfBirthService,
  ) {
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  get periodicityErrors() {
    const field = this.quotePackObsequeForms
      ?.get("quoteCalculeForms")
      ?.get("periodicity");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "periodicity_controlfield_warning_message";
      }
    }
    return undefined;
  }

  get insuredpersonsNumberErrors() {
    const field = this.quotePackObsequeForms
      ?.get("quoteCalculeForms")
      ?.get("insuredpersonsNumber");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "insured_persons_number_warning_message";
      }
    }
    return undefined;
  }

  get hasAddSpouseErrors() {
    const field = this.quotePackObsequeForms
      ?.get("quoteCalculeForms")
      ?.get("hasAddSpouse");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "has_add_spouse_warning_message";
      }
    }
    return undefined;
  }

  get dateOfBirthInsuredErrors() {
    const field = this.quotePackObsequeForms
      ?.get("quoteCalculeForms")
      ?.get("dateOfBirthInsured");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "date_of_birth_insured_warning_message";
      } else if (field?.errors?.["min"]) {
        return "pack_obseque_birth_date_insured_max_warning_message";
      } else if (field?.errors?.["max"]) {
        return "pack_obseque_birth_date_insured_min_warning_message";
      }
    }
    return undefined;
  }

  get dateOfBirthSpouseErrors() {
    const field = this.quotePackObsequeForms
      ?.get("quoteCalculeForms")
      ?.get("dateOfBirthSpouse");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "spouse_date_of_birth_warning_message";
      } else if (field?.errors?.["max"]) {
        return "pack_obseque_birth_date_insured_min_warning_message";
      }
    }
    return undefined;
  }

  get dateEffectErrors() {
    const field = this.quotePackObsequeForms
      ?.get("quoteCalculeForms")
      ?.get("dateEffect");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_date_warning";
      }
    }
    return undefined;
  }

  onCalculate() {
    const formData = this.quotePackObsequeForms.value.quoteCalculeForms;

    this.handleAfterCalculate.emit(formData as QuoteCalculeFormsData);
  }
}
