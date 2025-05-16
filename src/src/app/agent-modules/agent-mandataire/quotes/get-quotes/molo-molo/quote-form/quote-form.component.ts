import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { birthOfDateValidator } from "&app/@core/utils/age-calculation";
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { moloMoloContractDurationValidator } from "&app/@core/utils/forms-validations/quote-molo-molo-forms-validators";
import { CustomerInfos } from "&app/@shares";

import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import {
  MoloMoloQuoteCalculePlan,
  QuotesMoloMoloCalcQuoteDTO,
  QuotesMoloMoloCalculateQuote,
} from "&app/agent-modules/models/molo-molo.module";
import { DatePipe } from "@angular/common";
import { MoloMoloService } from "&app/agent-modules/services/molo-molo/molo-molo.service";
import {
  AfterViewInit,
  ChangeDetectorRef,
  Component,
  EventEmitter,
  Input,
  Output,
  TrackByFunction,
} from "@angular/core";
import {
  AbstractControl,
  FormGroup,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from "@angular/forms";
import {
  QUOTATION_AMOUNTS,
  INSUREDS_TYPE,
  MOLO_MOLO_QUOTE_OPTIONS,
  PAYMENT_FREQUENCY,
  MOLOMOLO_QUOTE_CALCULE_PLAN,
  DEATH_BENEFIT_PLAN,
} from "&app/@shares/constants/molo-molo";
import { isNumberValue } from "&app/@core/utils/forms-validations";

@Component({
  selector: "app-quote-form",
  templateUrl: "./quote-form.component.html",
  styleUrl: "./quote-form.component.scss",
})
export class QuoteFormComponent implements AfterViewInit {
  @Input() quoteMoloMoloForms: FormGroup<any>;
  @Input() customer: CustomerInfos;

  @Output() aftersubmit: EventEmitter<QuotesMoloMoloCalculateQuote> =
    new EventEmitter<QuotesMoloMoloCalculateQuote>();

  paymentFrequencies = PAYMENT_FREQUENCY;
  quotationAmounts = QUOTATION_AMOUNTS;
  insuredsType = INSUREDS_TYPE;
  quoteOptions = MOLO_MOLO_QUOTE_OPTIONS;

  moloMoloQuoteCalculePlan: MoloMoloQuoteCalculePlan[] =
    MOLOMOLO_QUOTE_CALCULE_PLAN;

  isSubmitedLoading = false;
  minactage: number;

  minDate: Date = new Date();

  selectedFormulas: string;
  selectedFrequency: string;
  minperiodicPremium: string;

  constructor(
    public validateDateOfBirthService: ValidateDateOfBirthService,
    private moloMoloService: MoloMoloService,
    private basicLoaderService: BasicLoaderService,
    private cdr: ChangeDetectorRef,
    private datepipe: DatePipe,
  ) {}

  ngAfterViewInit(): void {
    this.handleAutoFormValidation();
    this.cdr.detectChanges();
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

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "periodicity_controlfield_warning_message";
      }
    }
    return undefined;
  }

  get deathBenefitErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("deathBenefit");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get periodicPremiumErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("periodicPremium");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["inValideAmount"]) {
        return "molo_molo_premium_amount";
      }
    }
    return undefined;
  }

  get insuredTypeErrors() {
    const field = this.quoteMoloMoloForms
      ?.get("moloMoloQuoteCalculeForms")
      ?.get("insuredType");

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

  readonly frequencyKeyMap: Record<string, keyof MoloMoloQuoteCalculePlan> = {
    WEEKLY: "hebdomadaire",
    MONTHLY: "mensuelle",
    QUARTERLY: "trimestrielle",
    SEMESTERLY: "semestrielle",
    YEAANNUALRLY: "annuelle",
  };

  onSelectedFormulas(event: string): void {
    this.selectedFormulas = event;
    this.updatePeriodicPremium();

    this.handleDeathBenefit();
  }

  onSelectedFrequency(event: string): void {
    this.selectedFrequency = event;
    this.updatePeriodicPremium();
  }

  handleDeathBenefit() {
    const deathBenefitPlan = DEATH_BENEFIT_PLAN.find(
      (value) => value.formule === this.selectedFormulas,
    );
    this.quoteMoloMoloForms?.get("moloMoloQuoteCalculeForms")?.patchValue({
      deathBenefit: deathBenefitPlan.capitalDeces,
    });
  }

  private updatePeriodicPremium(): void {
    if (!this.selectedFormulas || !this.selectedFrequency) return;

    const plan = this.moloMoloQuoteCalculePlan.find(
      (value) => value.formule === this.selectedFormulas,
    );

    const fieldKey = this.frequencyKeyMap[this.selectedFrequency];

    if (plan && fieldKey) {
      const premium = plan[fieldKey];
      this.quoteMoloMoloForms?.get("moloMoloQuoteCalculeForms")?.patchValue({
        periodicPremium: premium,
      });
      this.minperiodicPremium = premium;
      this.quoteMoloMoloForms
        ?.get("moloMoloQuoteCalculeForms")
        ?.get("periodicPremium")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.periodicPremiumValidator(Number(premium)),
          ]),
        );

      this.quoteMoloMoloForms
        ?.get("moloMoloQuoteCalculeForms")
        ?.get("periodicPremium")
        ?.updateValueAndValidity();
    }
  }

  periodicPremiumValidator(currentAmount: number): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const amount: string = control?.value?.replace(/\s/g, "");
      const amountValue = Number(amount);

      if (!isNumberValue(amountValue)) {
        return { inValideAmount: true };
      }

      const isInValid = amountValue < currentAmount;
      return isInValid ? { inValideAmount: true } : null;
    };
  }

  onSubmitQuoteMoloMolo() {
    const formData = this.quoteMoloMoloForms?.get(
      "moloMoloQuoteCalculeForms",
    ).value;

    console.log("formData", formData);

    this.basicLoaderService.handleBundleLoading(true);

    const newQuoteCalculateData = this.buildCalcQuotePayload();
    this.isSubmitedLoading = true;
    console.log("newQuoteCalculateData", newQuoteCalculateData);
    this.moloMoloService.postQuotesCalcQuote(newQuoteCalculateData).subscribe({
      next: (calculateData) => {
        this.isSubmitedLoading = false;
        this.aftersubmit.emit(calculateData as QuotesMoloMoloCalculateQuote);
        this.basicLoaderService.handleBundleLoading(false);
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
  private formatDateForSubmission(date: Date | string): string {
    return changeDateSeparator(date, this.datepipe, "dd/MM/YYYY");
  }

  private buildCalcQuotePayload(): QuotesMoloMoloCalcQuoteDTO {
    const formData = this.quoteMoloMoloForms?.get(
      "moloMoloQuoteCalculeForms",
    ).value;
    console.log("formData", formData);

    const effectiveDate = formData.dateEffect;
    return {
      deathBenefit: formData.deathBenefit,
      paymentFrequecy: formData.periodicity,
      contractTime: Number(formData.contractDuration),
      effectiveDate: this.formatDateForSubmission(effectiveDate),
      deathPremium: Number(formData.periodicPremium),
      option: formData.option,
    };
  }
}
