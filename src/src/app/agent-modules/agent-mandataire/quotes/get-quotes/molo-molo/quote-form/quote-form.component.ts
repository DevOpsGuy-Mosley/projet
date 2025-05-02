import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { birthOfDateValidator } from "&app/@core/utils/age-calculation";
import { moloMoloContractDurationValidator } from "&app/@core/utils/forms-validations/quote-molo-molo-forms-validators";
import { CustomerInfos } from "&app/@shares";
import {
  INSUREDS_TYPE,
  PAYMENT_FREQUENCY,
  QUOTATION_AMOUNTS,
} from "&app/@shares/constants";
import {
  AfterViewInit,
  Component,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-quote-form",
  templateUrl: "./quote-form.component.html",
  styleUrl: "./quote-form.component.scss",
})
export class QuoteFormComponent implements AfterViewInit {
  @Input() quoteMoloMoloForms: FormGroup<any>;
  @Input() customer: CustomerInfos;

  paymentFrequencies = PAYMENT_FREQUENCY;
  quotationAmounts = QUOTATION_AMOUNTS;
  insuredsType = INSUREDS_TYPE;

  isSubmitedLoading = false;
  minactage: number;

  minDate: Date = new Date();

  constructor(public validateDateOfBirthService: ValidateDateOfBirthService) {}

  ngAfterViewInit(): void {
    this.handleAutoFormValidation();
  }

  paymentFrequenciesTrackBy: TrackByFunction<{
    label: string;
    value: string;
    type: number;
  }> = (_, data) => data?.value;

  quotationAmountTrackBy: TrackByFunction<{
    label: string;
    value: number;
  }> = (_, data) => data?.value;

  handleAutoFormValidation() {
    this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("insuredDateOfBirth")
      ?.setValidators(
        Validators.compose([Validators.required, birthOfDateValidator()]),
      );

    this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("contractDuration")
      ?.setValidators(
        Validators.compose([
          Validators.required,
          moloMoloContractDurationValidator(),
        ]),
      );
  }

  get insuredDateOfBirthErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("insuredDateOfBirth");
    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      } else if (field?.errors?.["inValideAge"]) {
        return "message_molomolo_birthdate_fieldValidator";
      }
    }
    return undefined;
  }

  get periodicityErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("periodicity");
    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "periodicity_controlfield_warning_message";
      }
    }
    return undefined;
  }

  get amountErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("amount");
    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "quotation_amount_warning_message";
      }
    }
    return undefined;
  }

  get insuredTypeErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("insuredType");
    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "insuredType_warning_message";
      }
    }
    return undefined;
  }

  get insuredFullnameErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("insuredFullname");
    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "insuredFullname_warning_message";
      }
    }
    return undefined;
  }

  get dateEffectErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("dateEffect");
    console.log("field", field);
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_date_warning";
      }
    }
    return undefined;
  }

  get contractDurationErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("contractDuration");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["inValideContractDuration"]) {
        return "minimum_duration_contract";
      }
    }
    return undefined;
  }
}
