import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { QuoteGetquoteRetraiteViewquoteComponent } from "../quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { calculateMinAge } from "&app/@core/utils/calculate-min-age";

@Component({
  selector: "app-quote-getquote-retraite-subscription",
  templateUrl: "./quote-getquote-retraite-subscription.component.html",
  styleUrls: ["./quote-getquote-retraite-subscription.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class QuoteGetquoteRetraiteSubscriptionComponent
  implements OnInit, OnDestroy
{
  @ViewChild(QuoteGetquoteRetraiteViewquoteComponent)
  childquoteGetquoteRetraiteViewquote: QuoteGetquoteRetraiteViewquoteComponent;
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() load: QuoteGetquoteRetraiteViewquoteComponent;
  quotationselection = "1";
  contractselection: string;
  hideRequired = true;
  dob: string;
  retage: number;
  minactage: number;
  actage: number;
  events: string[] = [];
  minDate: Date;
  maxDate: Date;
  maxDate1: Date = new Date();

  ngSelect = "No";
  lifeQuoteCalcinputsobj: LifeQuoteCalcinputs = {
    gender: 0,
    subscriptionType: 0,
    productcode: 0,
    plancode: 0,
    haveExistingpolicy: false,
    initialContribution: 0,
    benafitsAmount: 0,
    curntMonthContribution: 0,
    newMonthContribution: 0,
    dOB: "",
    retirementAge: 0,
    contributionStartDate: "",
  };
  lifeQuoteCalcRequest: LifeQuoteCalcRequest = {
    agentId: 0,
    lifeQuoteCalcinputsobj: this.lifeQuoteCalcinputsobj,
  };
  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues;

  customerdob = "";
  customdob: string;
  dobcustomer = false;

  @Input() quoteRetraiteForm: FormGroup;
  retraiteSubscriptionForms: FormGroup;
  dobfounddobFormControl = false;
  dobform: boolean;
  retageValidated = true;
  subscpnstatus = false;

  @Output()
  RetAgeValidation: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(
    private CustomerService: CustomerServiceService,
    private lifequotecalcservice: LifequotecalcServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService: ValidateDateOfBirthService,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.retraiteSubscriptionForms = this.quoteRetraiteForm?.get(
      "retraiteSubscriptionForms",
    ) as FormGroup;
    if (this.CustomerService?.getnavigation === "lead") {
      if (
        this.CustomerService?.getLeadDob() === null ||
        this.CustomerService?.getLeadDob() === ""
      ) {
        this.dobfounddobFormControl = false;
      } else {
        this.dobfounddobFormControl = true;
        this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue({
          dobFormControl: this.customdob,
        });
      }
    } else if (this.CustomerService?.getnavigation === "czone") {
      this.customerdob = this.CustomerService?.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          "dd-MM-yyyy",
        ) as string;
        this.dobfounddobFormControl = true;
        this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue({
          dobFormControl: this.customdob,
        });
      } else {
        this.dobfounddobFormControl = false;
      }
    } else {
      this.dobfounddobFormControl = false;
      this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue({
        dobFormControl: "",
      });
    }

    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate?.getDate() + 1);
    this.maxDate.setDate(this.minDate?.getDate() + 90);

    const maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1?.getFullYear() - 18);

    this.quoteRetraiteForm
      ?.get("retraiteSubscriptionForms")
      ?.valueChanges.subscribe((form) => {
        if (form.initcontrbtnFormControl) {
          this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue(
            {
              initcontrbtnFormControl: this.currencypipe.transform(
                form.initcontrbtnFormControl
                  .replace(/\D/g, "")
                  .replace(/^ +/, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.currentcontrbtnFormControl) {
          this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue(
            {
              currentcontrbtnFormControl: this.currencypipe.transform(
                form.currentcontrbtnFormControl
                  .replace(/\D/g, "")
                  .replace(/^ +/, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.newcontrbtnFormControl) {
          this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue(
            {
              newcontrbtnFormControl: this.currencypipe.transform(
                form.newcontrbtnFormControl
                  .replace(/\D/g, "")
                  .replace(/^ +/, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.monthlycontrbtnFormControl) {
          this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue(
            {
              monthlycontrbtnFormControl: this.currencypipe.transform(
                form.monthlycontrbtnFormControl
                  .replace(/\D/g, "")
                  .replace(/^ +/, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.initcontrbtnFormControl) {
          this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue(
            {
              initcontrbtnFormControl: this.currencypipe.transform(
                form.initcontrbtnFormControl
                  .replace(/\D/g, "")
                  .replace(/^ +/, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.defndbnftFormControl) {
          this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.patchValue(
            {
              defndbnftFormControl: this.currencypipe.transform(
                form.defndbnftFormControl.replace(/\D/g, "").replace(/^ +/, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }
      });
  }

  onChange(value: { value: string }) {
    this.quotationselection = value.value;

    if (this.quotationselection === "1") {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("defndbnftFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("defndbnftFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (this.quotationselection == "2") {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("defndbnftFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("defndbnftFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.valid) {
      this.subscpnstatus = true;
    } else {
      this.subscpnstatus = false;
    }

    this.quoteRetraiteForm
      ?.get("retraiteSubscriptionForms")
      ?.valueChanges.subscribe(() => {
        if (this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.valid) {
          this.subscpnstatus = true;
        } else {
          this.subscpnstatus = false;
        }
      });

    if (this.quotationselection === "1" && this.contractselection === "Yes") {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("currentcontrbtn1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("currentcontrbtn1FormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ]),
        );
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "1" &&
      this.contractselection === "No"
    ) {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ]),
        );
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();
    }
  }

  dobinput(event: Date) {
    this.minactage = calculateMinAge(event);
  
    if (
      this.retage > this.minactage &&
      this.quotationselection === "1" &&
      (this.contractselection === "Yes" || this.contractselection === "No")
    ) {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.setValidators([Validators.min(this.minactage), Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.removeValidators([Validators.required]);

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.updateValueAndValidity();
    } else if (
      this.retage < this.minactage &&
      this.quotationselection === "2"
    ) {
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("defndbnftFormControl")
        ?.setValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("defndbnftFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("genderFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("initcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("dobFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("exstretFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("contrbtndateFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.setValidators([Validators.min(this.minactage), Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.updateValueAndValidity();

      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.updateValueAndValidity();
    }

    this.quoteRetraiteForm?.get("retraiteSubscriptionForms").patchValue({
      ageFormControl: this.minactage,
    });
  }

  retagevalidation(retage: string) {
    this.retage = Number(retage);
    if (this.retage >= this.minactage) {
      this.retageValidated = true;
    } else {
      this.retageValidated = false;
      this.quoteRetraiteForm
        ?.get("retraiteSubscriptionForms")
        ?.get("ageFormControl")
        ?.setValidators([Validators.min(this.minactage), Validators.required]);
    }

    if (this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.valid) {
      this.subscpnstatus = true;
    } else {
      this.subscpnstatus = false;
    }

    this.quoteRetraiteForm
      ?.get("retraiteSubscriptionForms")
      ?.valueChanges.subscribe(() => {
        if (this.quoteRetraiteForm?.get("retraiteSubscriptionForms")?.valid) {
          this.subscpnstatus = true;
        } else {
          this.subscpnstatus = false;
        }
      });
  }

  get ageFormControlErrors() {
    const field = this.quoteRetraiteForm
      ?.get("retraiteSubscriptionForms")
      ?.get("ageFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      const { min, actual } = field.errors.min;
      if (min > actual) {
        return "minimum_duration_contract";
      }
    }
    return;
  }

  onSubmit() {
    const { retraiteSubscriptionForms } = this.quoteRetraiteForm.value;

    if (retraiteSubscriptionForms.genderFormControl === "Female") {
      this.lifeQuoteCalcinputsobj.gender = 1;
    } else if (retraiteSubscriptionForms.genderFormControl === "Male") {
      this.lifeQuoteCalcinputsobj.gender = 0;
    }
    const number = Number(
      retraiteSubscriptionForms.initcontrbtnFormControl.replace(/[^0-9]+/g, ""),
    );
    this.lifeQuoteCalcinputsobj.initialContribution = number;
    this.lifeQuoteCalcinputsobj.dOB = retraiteSubscriptionForms.dobFormControl;

    let exstretFormControl = false;
    if (retraiteSubscriptionForms.exstretFormControl === "Yes") {
      exstretFormControl = true;
      const curntMonthContribution = Number(
        retraiteSubscriptionForms.currentcontrbtnFormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.curntMonthContribution =
        curntMonthContribution;
      const number = Number(
        retraiteSubscriptionForms.newcontrbtnFormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.newMonthContribution = number;
    } else if (retraiteSubscriptionForms.exstretFormControl === "No") {
      exstretFormControl = false;
      const number = Number(
        retraiteSubscriptionForms.monthlycontrbtnFormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
      this.lifeQuoteCalcinputsobj.newMonthContribution = 0;
    }
    this.lifeQuoteCalcinputsobj.haveExistingpolicy = exstretFormControl;
    this.lifeQuoteCalcinputsobj.subscriptionType = 0;

    this.lifeQuoteCalcinputsobj.contributionStartDate =
      retraiteSubscriptionForms.contrbtndateFormControl;
    this.lifeQuoteCalcinputsobj.productcode = 12;
    this.lifeQuoteCalcinputsobj.plancode = 85;
    this.lifeQuoteCalcinputsobj.retirementAge =
      retraiteSubscriptionForms.ageFormControl;

    this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
      this.lifeQuoteCalcinputsobj;

    const dOB: Date = retraiteSubscriptionForms.dobFormControl;
    this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
      this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

    const contributionStartDate: Date =
      retraiteSubscriptionForms.contrbtndateFormControl;
    this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
      this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";

    this.lifequotecalcservice
      .LifeQuoteCalc(this.lifeQuoteCalcRequest)
      .subscribe(async (data) => {
        this.lifeQuoteCalcResponseValues = data;
        if (this.lifeQuoteCalcResponseValues.apiStatus) {
          await this.lifequotecalcservice.setRetraiteSubDetails(
            this.lifeQuoteCalcResponseValues,
          );
          this.aftersubmit.emit(true);
        }
      });
  }

  ngOnDestroy() {
    this.CustomerService.setnavigatio("getquote");
  }
}
