import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { calculateMinAge } from "&app/@core/utils/calculate-min-age";
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnDestroy,
  OnInit,
  Output,
} from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";

@Component({
  selector: "app-quote-getquote-etudes-subscription",
  templateUrl: "./quote-getquote-etudes-subscription.component.html",
  styleUrls: ["./quote-getquote-etudes-subscription.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class QuoteGetquoteEtudesSubscriptionComponent
  implements OnInit, OnDestroy
{
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();

  @Input() quoteEtudeForm: FormGroup;

  subscriptionEtudesForms: FormGroup;

  isTermSavings = false;
  contractselection: string;
  hideRequired = true;
  ngSelect = "No";
  customerdob = "";
  customdob: string;
  dobcustomer = false;

  minDate: Date;
  maxDate: Date;
  maxDate1: Date = new Date();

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
  dobform: boolean;
  minactage: number;
  dobfounddobformcontrol = false;
  retage: number;

  constructor(
    private CustomerService: CustomerServiceService,
    private lifequotecalcservice: LifequotecalcServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService: ValidateDateOfBirthService,
    public formateNumbeService: FormateNumbeService,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.subscriptionEtudesForms = this.quoteEtudeForm?.get(
      "subscriptionEtudesForms",
    ) as FormGroup;

    if (this.CustomerService.getnavigation === "lead") {
      if (
        this.CustomerService.getLeadDob() === null ||
        this.CustomerService.getLeadDob() === ""
      ) {
        this.dobfounddobformcontrol = false;
      } else {
        this.dobfounddobformcontrol = true;
        this.subscriptionEtudesForms?.patchValue({
          dobFormControl: this.customdob,
        });
      }
    } else if (this.CustomerService.getnavigation === "czone") {
      this.customerdob = this.CustomerService.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          "dd-MM-yyyy",
        ) as string;
        this.dobfounddobformcontrol = true;
        this.subscriptionEtudesForms?.patchValue({
          dobFormControl: this.customdob,
        });
      } else {
        this.dobfounddobformcontrol = false;
      }
    } else {
      this.dobfounddobformcontrol = false;
      this.subscriptionEtudesForms?.patchValue({
        dobFormControl: "",
      });
    }

    this.handleSetDate();

    this.handleInitialFormValues();
  }

  handleInitialFormValues() {
    this.subscriptionEtudesForms?.valueChanges.subscribe((form) => {
      if (form.initcontrbtnFormControl) {
        this.subscriptionEtudesForms?.patchValue(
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
        this.subscriptionEtudesForms?.patchValue(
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
        this.subscriptionEtudesForms?.patchValue(
          {
            newcontrbtnFormControl: this.currencypipe.transform(
              Number(form.newcontrbtnFormControl.replace(/\D/g, "")),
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
        this.subscriptionEtudesForms?.patchValue(
          {
            monthlycontrbtnFormControl: this.currencypipe.transform(
              Number(form.monthlycontrbtnFormControl.replace(/\D/g, "")),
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
        this.subscriptionEtudesForms?.patchValue(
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
      if (form.termamtFormControl) {
        this.subscriptionEtudesForms?.patchValue(
          {
            termamtFormControl: this.currencypipe.transform(
              form.termamtFormControl.replace(/\D/g, "").replace(/^ +/, ""),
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

  handleSetDate() {
    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);

    const maxDate = new Date();
    this.maxDate1.setFullYear(maxDate.getFullYear() - 18);
  }

  dobinput(event: Date) {
    this.minactage = calculateMinAge(event);
    console.log("minactage", this.minactage);

    this.quoteEtudeForm
      ?.get("subscriptionEtudesForms")
      ?.get("contlengthFormControl")
      ?.setValidators([Validators.min(this.minactage), Validators.required]);

    this.quoteEtudeForm?.get("subscriptionEtudesForms").patchValue({
      contlengthFormControl: this.minactage,
    });
  }

  durationContractValidation(retage: string) {
    this.retage = Number(retage);
    if (this.retage >= this.minactage) {
      this.subscriptionEtudesForms
        ?.get("subscriptionEtudesForms")
        ?.get("contlengthFormControl")
        ?.setValidators([Validators.min(this.minactage), Validators.required]);
    }
  }

  get ageFormControlErrors() {
    const field = this.subscriptionEtudesForms?.get("contlengthFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      const { min, actual } = field.errors.min;
      if (min > actual) {
        return "minimum_duration_contract";
      }
    }
    return;
  }

  handleSimulationTyepCheckout(value: { value: string }) {
    this.isTermSavings = value.value !== "CONTRIBUTION";

    if (this.subscriptionEtudesForms?.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.subscriptionEtudesForms?.valueChanges.subscribe(() => {
      if (this.subscriptionEtudesForms?.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (!this.isTermSavings) {
      this.handleChangeContributorIputRequred();
    } else if (this.isTermSavings) {
      this.handleChangeTermSavingsIputRequred();
    }
    this.subscriptionEtudesForms?.updateValueAndValidity();
  }

  handleChangeContributorIputRequred() {
    this.subscriptionEtudesForms?.get("genderFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("genderFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("dobFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("dobFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("contlengthFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contlengthFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("exstpolicyFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("exstpolicyFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("contrbtndateFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contrbtndateFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("termamtFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("termamtFormControl")
      ?.updateValueAndValidity();
  }

  handleChangeTermSavingsIputRequred() {
    this.subscriptionEtudesForms?.get("genderFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("genderFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("dobFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("dobFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("contlengthFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contlengthFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("contrbtndateFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contrbtndateFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("termamtFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("termamtFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("contlengthFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contlengthFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("exstpolicyFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("exstpolicyFormControl")
      ?.updateValueAndValidity();
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.subscriptionEtudesForms?.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.subscriptionEtudesForms?.valueChanges.subscribe(() => {
      if (this.subscriptionEtudesForms?.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (!this.isTermSavings && this.contractselection === "Yes") {
      this.subscriptionEtudesForms
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.subscriptionEtudesForms
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.subscriptionEtudesForms
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ]),
        );
      this.subscriptionEtudesForms
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.subscriptionEtudesForms
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.subscriptionEtudesForms
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();
    } else if (!this.isTermSavings && this.contractselection === "No") {
      this.subscriptionEtudesForms
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ]),
        );
      this.subscriptionEtudesForms
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.subscriptionEtudesForms
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.subscriptionEtudesForms
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.subscriptionEtudesForms
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.subscriptionEtudesForms
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();
    }
  }

  onSubmit() {
    this.subscriptionEtudesForms?.get("genderFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("genderFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("dobFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("dobFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("contlengthFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contlengthFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("exstpolicyFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("exstpolicyFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("contrbtndateFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("contrbtndateFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("durationFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("durationFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms?.get("amountFormControl")?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("amountFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("initcontrbtnFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("initcontrbtnFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("currentcontrbtnFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("currentcontrbtnFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("newcontrbtnFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("newcontrbtnFormControl")
      ?.updateValueAndValidity();

    this.subscriptionEtudesForms
      ?.get("monthlycontrbtnFormControl")
      ?.markAsTouched();
    this.subscriptionEtudesForms
      ?.get("monthlycontrbtnFormControl")
      ?.updateValueAndValidity();

    if (!this.isTermSavings) {
      this.lifeQuoteCalcinputsobj.subscriptionType = 0;

      if (this.subscriptionEtudesForms?.value.genderFormControl === "Female") {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.subscriptionEtudesForms?.value.genderFormControl === "Male"
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }

      const initcontrbtnFormControlToNumber = Number(
        this.subscriptionEtudesForms?.value.initcontrbtnFormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );

      this.lifeQuoteCalcinputsobj.initialContribution =
        initcontrbtnFormControlToNumber;
      this.lifeQuoteCalcinputsobj.dOB =
        this.subscriptionEtudesForms?.value.dobFormControl;

      let exstpolicyFormControl = false;

      if (this.subscriptionEtudesForms?.value.exstpolicyFormControl === "Yes") {
        exstpolicyFormControl = true;

        const currentcontrbtnFormControlToNumber = Number(
          this.subscriptionEtudesForms?.value.currentcontrbtnFormControl,
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution =
          currentcontrbtnFormControlToNumber;

        const newcontrbtnFormControlToNumber = Number(
          this.subscriptionEtudesForms?.value.newcontrbtnFormControl.replace(
            /[^0-9]+/g,
            "",
          ),
        );
        this.lifeQuoteCalcinputsobj.newMonthContribution =
          newcontrbtnFormControlToNumber;
      } else if (
        this.subscriptionEtudesForms?.value.exstpolicyFormControl === "No"
      ) {
        exstpolicyFormControl = false;
        const monthlycontrbtnFormControlToNumber = Number(
          this.subscriptionEtudesForms?.value.monthlycontrbtnFormControl.replace(
            /[^0-9]+/g,
            "",
          ),
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution =
          monthlycontrbtnFormControlToNumber;
        this.lifeQuoteCalcinputsobj.newMonthContribution = 0;
      }

      this.lifeQuoteCalcinputsobj.haveExistingpolicy = exstpolicyFormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.subscriptionEtudesForms?.value.contrbtndateFormControl;
      this.lifeQuoteCalcinputsobj.productcode = 91;

      if (
        this.subscriptionEtudesForms?.value.durationFormControl === "5yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "one"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 80;
      } else if (
        this.subscriptionEtudesForms?.value.durationFormControl === "5yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "two"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 82;
      } else if (
        this.subscriptionEtudesForms?.value.durationFormControl === "7yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "one"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 81;
      } else if (
        this.subscriptionEtudesForms?.value.durationFormControl === "7yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "two"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 83;
      }
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.subscriptionEtudesForms?.value.contlengthFormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      const dOB: Date = this.subscriptionEtudesForms?.value.dobFormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

      const contributionStartDate: Date =
        this.subscriptionEtudesForms?.value.contrbtndateFormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";
    } else if (this.isTermSavings) {
      this.lifeQuoteCalcinputsobj.subscriptionType = 1;
      if (this.subscriptionEtudesForms?.value.genderFormControl === "Female") {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.subscriptionEtudesForms?.value.genderFormControl === "Male"
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      const initcontrbtnFormControlToNumber = Number(
        this.subscriptionEtudesForms?.value.initcontrbtnFormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.initialContribution =
        initcontrbtnFormControlToNumber;

      this.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(
          this.subscriptionEtudesForms?.value.dobFormControl,
          "dd-MM-yyyy",
        ) || "";
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.subscriptionEtudesForms?.value.contrbtndateFormControl;

      const termamtFormControlToNumber = Number(
        this.subscriptionEtudesForms?.value.termamtFormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.benafitsAmount = termamtFormControlToNumber;

      this.lifeQuoteCalcinputsobj.productcode = 91;
      if (
        this.subscriptionEtudesForms?.value.durationFormControl === "5yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "one"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 80;
      } else if (
        this.subscriptionEtudesForms?.value.durationFormControl === "5yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "two"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 82;
      } else if (
        this.subscriptionEtudesForms?.value.durationFormControl === "7yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "one"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 81;
      } else if (
        this.subscriptionEtudesForms?.value.durationFormControl === "7yr" &&
        this.subscriptionEtudesForms?.value.amountFormControl === "two"
      ) {
        this.lifeQuoteCalcinputsobj.plancode = 83;
      }
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.subscriptionEtudesForms?.value.contlengthFormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      const dOB: Date = this.subscriptionEtudesForms?.value.dobFormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

      const contributionStartDate: Date =
        this.subscriptionEtudesForms?.value.contrbtndateFormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";
    }

    this.lifequotecalcservice
      .LifeQuoteCalc(this.lifeQuoteCalcRequest)
      .subscribe((data) => {
        this.lifeQuoteCalcResponseValues = data;
        if (this.lifeQuoteCalcResponseValues.apiStatus) {
          this.lifequotecalcservice.setEtudesSubDetails(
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
