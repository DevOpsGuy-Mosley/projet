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
import { QuoteGetquoteSolidasViewquoteComponent } from "../quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component";
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";

@Component({
  selector: "app-quote-getquote-solidas-subscription",
  templateUrl: "./quote-getquote-solidas-subscription.component.html",
  styleUrls: ["./quote-getquote-solidas-subscription.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class QuoteGetquoteSolidasSubscriptionComponent
  implements OnInit, OnDestroy
{
  @ViewChild(QuoteGetquoteSolidasViewquoteComponent)
  childquoteGetquoteSolidasViewquote: QuoteGetquoteSolidasViewquoteComponent;
  @Output() inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Output() aftersubmit: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input()
  load: QuoteGetquoteSolidasViewquoteComponent;

  ngSelect = "No";
  quotationselection = "1";
  contractselection: string;
  hideRequired = true;
  mincontbnlimit = 0;
  policy = "Yes";
  valuechange: string;
  ngPremium = "116";
  maxDate1: Date = new Date();
  minDate: Date;
  maxDate: Date;
  contributionvalue: number;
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
  dobfounddob1formcontrol = false;

  @Input() quoteSolidasForm: FormGroup;
  solidasSubscriptionforms: FormGroup;

  dobform: boolean;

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
    this.solidasSubscriptionforms = this.quoteSolidasForm.get(
      "formSolidasSubscription",
    ) as FormGroup;
    if (this.CustomerService.getnavigation === "lead") {
      if (
        this.CustomerService.getLeadDob() === null ||
        this.CustomerService.getLeadDob() === ""
      ) {
        this.dobfounddob1formcontrol = false;
      } else {
        this.dobfounddob1formcontrol = true;
        this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      }
    } else if (this.CustomerService.getnavigation === "czone") {
      this.customerdob = this.CustomerService.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          "dd-MM-yyyy",
        ) as string;
        this.dobfounddob1formcontrol = true;
        this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue({
        dob1FormControl: "",
        dob2FormControl: "",
      });
    }

    this.handleDefinedontribution();

    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);

    const maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);

    this.quoteSolidasForm
      .get("formSolidasSubscription")
      ?.valueChanges.subscribe((form) => {
        if (form.initcontrbtn1FormControl) {
          this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
            {
              initcontrbtn1FormControl: this.currencypipe.transform(
                form.initcontrbtn1FormControl.replace(/\D/g, ""),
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
          this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
            {
              currentcontrbtnFormControl: this.currencypipe.transform(
                form.currentcontrbtnFormControl.replace(/\D/g, ""),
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
          this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
            {
              newcontrbtnFormControl: this.currencypipe.transform(
                form.newcontrbtnFormControl.replace(/\D/g, ""),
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
          this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
            {
              monthlycontrbtnFormControl: this.currencypipe.transform(
                form.monthlycontrbtnFormControl.replace(/\D/g, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.initcontrbtn2FormControl) {
          this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
            {
              initcontrbtn2FormControl: this.currencypipe.transform(
                form.initcontrbtn2FormControl.replace(/\D/g, ""),
                "CAD",
                "",
                "1.0-0",
                "fr",
              ),
            },
            { emitEvent: false },
          );
        }

        if (form.termsvgFormControl) {
          this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
            {
              termsvgFormControl: this.currencypipe.transform(
                form.termsvgFormControl.replace(/\D/g, ""),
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

  ngOnDestroy() {
    this.CustomerService.setnavigatio("getquote");
  }

  onChange(value: { value: string }) {
    this.quotationselection = value.value;

    if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.quoteSolidasForm
      .get("formSolidasSubscription")
      ?.valueChanges.subscribe(() => {
        if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
          this.inputChanged.emit(true);
        } else {
          this.inputChanged.emit(false);
        }
      });

    if (this.quotationselection === "1") {
      this.handleDefinedontribution();
    } else if (this.quotationselection === "2") {
      this.handleDefinedBenefition();
    }
  }

  handleDefinedontribution() {
    if (this.quotationselection !== "2") {
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("initcontrbtn1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("initcontrbtn1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob1FormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate1FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.valueChanges.subscribe(() => {
          if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
            this.inputChanged.emit(true);
          } else {
            this.inputChanged.emit(false);
          }
        });
    } else {
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender1FormControl")
        ?.clearValidators();
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob1FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength1FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death1FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("exstsolidasFormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("exstsolidasFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate1FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate1FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender2FormControl")
        ?.removeValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob2FormControl")
        ?.removeValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength2FormControl")
        ?.removeValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death2FormControl")
        ?.removeValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate2FormControl")
        ?.removeValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("termsvgFormControl")
        ?.removeValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("termsvgFormControl")
        ?.updateValueAndValidity();

      // this.quoteSolidasForm
      //   .get("formSolidasSubscription").;
    }
  }

  handleDefinedBenefition() {
    if (this.quotationselection === "2") {
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("initcontrbtn2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("initcontrbtn2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate2FormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("termsvgFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("termsvgFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.updateValueAndValidity();
    } else {
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender2FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("gender2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("initcontrbtn2FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("initcontrbtn2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob2FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("dob2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength2FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contlength2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death2FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("death2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate2FormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("termsvgFormControl")
        ?.setValidators([Validators.requiredTrue]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("termsvgFormControl")
        ?.updateValueAndValidity();

      //   this.quoteSolidasForm
      //     .get("formSolidasSubscription")
      //     ?.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.quoteSolidasForm
      .get("formSolidasSubscription")
      ?.valueChanges.subscribe(() => {
        if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
          this.inputChanged.emit(true);
        } else {
          this.inputChanged.emit(false);
        }
      });

    if (this.quotationselection === "1" && this.contractselection === "Yes") {
      this.mincontbnlimit = 10000;
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "1" &&
      this.contractselection === "No"
    ) {
      this.mincontbnlimit = 10000;

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();
    }
  }

  onDeathChange(value: string) {
    if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }
    this.quoteSolidasForm
      .get("formSolidasSubscription")
      ?.valueChanges.subscribe(() => {
        if (this.quoteSolidasForm.get("formSolidasSubscription")?.valid) {
          this.inputChanged.emit(true);
        } else {
          this.inputChanged.emit(false);
        }
      });

    if (value === "116" && this.contractselection === "Yes") {
      const amount = 10000;

      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 10000;
    }

    if (value === "116" && this.contractselection === "No") {
      const amount = 10000;
      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTenThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 10000;
    } else if (value === "101" && this.contractselection === "Yes") {
      const amount = 15000;

      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFifteenThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 15000;
    } else if (value === "101" && this.contractselection === "No") {
      const amount = 15000;
      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFifteenThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 15000;
    } else if (value === "102" && this.contractselection === "Yes") {
      const amount = 25000;

      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTwentyFiveThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 25000;
    } else if (value === "102" && this.contractselection === "No") {
      const amount = 25000;
      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanTwentyFiveThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 25000;
    } else if (value === "103" && this.contractselection === "Yes") {
      const amount = 35000;

      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanThirtyFiveThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 35000;
    } else if (value === "103" && this.contractselection === "No") {
      const amount = 35000;
      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanThirtyFiveThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();
      this.mincontbnlimit = 35000;
    } else if (value === "104" && this.contractselection === "Yes") {
      const amount = 50000;

      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          newcontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.setValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFiftyThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.mincontbnlimit = 50000;
    } else if (value === "104" && this.contractselection === "No") {
      const amount = 50000;
      this.quoteSolidasForm.get("formSolidasSubscription")?.patchValue(
        {
          monthlycontrbtnFormControl: this.currencypipe.transform(
            amount.toString().replace(/\D/g, ""),
            "CAD",
            "",
            "1.0-0",
            "fr",
          ),
        },
        { emitEvent: false },
      );

      this.mincontbnlimit = 50000;

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterThanFiftyThousandValidator(),
          ]),
        );
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.quoteSolidasForm
        .get("formSolidasSubscription")
        ?.get("newcontrbtnFormControl")
        ?.updateValueAndValidity();
    }
  }
  onContbn(value: string) {
    this.contributionvalue = Number(value.replace(/[^0-9]+/g, ""));
    if (this.contributionvalue < this.mincontbnlimit) {
      alert(
        "The value of the minimum monthly contribution must be greater than " +
          this.mincontbnlimit +
          " F CFA",
      );
    }
  }

  onSolidasSubmited() {
    console.log(
      "from errors",
      this.quoteSolidasForm.get("formSolidasSubscription")?.errors,
    );

    console.log(
      "from errors",
      this.quoteSolidasForm.get("formSolidasSubscription"),
    );

    console.log(
      "from invalid",
      this.quoteSolidasForm.get("formSolidasSubscription")?.invalid,
    );
    const { formSolidasSubscription } = this.quoteSolidasForm.value;

    if (
      this.quoteSolidasForm.get("formSolidasSubscription")?.valid &&
      this.quotationselection === "1"
    ) {
      if (formSolidasSubscription.gender1FormControl === "Female") {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (formSolidasSubscription.gender1FormControl === "Male") {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }

      const number = Number(
        formSolidasSubscription.initcontrbtn1FormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB = formSolidasSubscription.dob1FormControl;

      let exstsolidasFormControl = false;
      if (formSolidasSubscription.exstsolidasFormControl === "Yes") {
        exstsolidasFormControl = true;
        const number = Number(
          formSolidasSubscription.currentcontrbtnFormControl.replace(
            /[^0-9]+/g,
            "",
          ),
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        const newMonthContribution = Number(
          formSolidasSubscription.newcontrbtnFormControl.replace(
            /[^0-9]+/g,
            "",
          ),
        );
        this.lifeQuoteCalcinputsobj.newMonthContribution = newMonthContribution;
      } else if (formSolidasSubscription.exstsolidasFormControl === "No") {
        exstsolidasFormControl = false;
        const number = Number(
          formSolidasSubscription.monthlycontrbtnFormControl.replace(
            /[^0-9]+/g,
            "",
          ),
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        this.lifeQuoteCalcinputsobj.newMonthContribution = 0;
      }
      this.lifeQuoteCalcinputsobj.haveExistingpolicy = exstsolidasFormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 0;

      this.lifeQuoteCalcinputsobj.contributionStartDate =
        formSolidasSubscription.contrbtndate1FormControl;
      this.lifeQuoteCalcinputsobj.productcode = 92;
      this.lifeQuoteCalcinputsobj.plancode =
        formSolidasSubscription.death1FormControl;
      this.lifeQuoteCalcinputsobj.retirementAge =
        formSolidasSubscription.contlength1FormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      const dOB: Date = formSolidasSubscription.dob1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

      const contributionStartDate: Date =
        formSolidasSubscription.contrbtndate1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";
    } else if (
      this.quoteSolidasForm.get("formSolidasSubscription")?.valid &&
      this.quotationselection === "2"
    ) {
      if (formSolidasSubscription.gender2FormControl === "Female") {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (formSolidasSubscription.gender2FormControl === "Male") {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      const initialContribution = Number(
        formSolidasSubscription.initcontrbtn2FormControl.replace(
          /[^0-9]+/g,
          "",
        ),
      );
      this.lifeQuoteCalcinputsobj.initialContribution = initialContribution;
      this.lifeQuoteCalcinputsobj.dOB = formSolidasSubscription.dob2FormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        formSolidasSubscription.contrbtndate2FormControl;
      const number = Number(
        formSolidasSubscription.termsvgFormControl.replace(/[^0-9]+/g, ""),
      );
      this.lifeQuoteCalcinputsobj.benafitsAmount = number;
      this.lifeQuoteCalcinputsobj.productcode = 92;
      this.lifeQuoteCalcinputsobj.plancode =
        formSolidasSubscription.death2FormControl;
      this.lifeQuoteCalcinputsobj.retirementAge =
        formSolidasSubscription.contlength2FormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 1;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      const dOB: Date = formSolidasSubscription.dob2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

      const contributionStartDate: Date =
        formSolidasSubscription.contrbtndate2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";
    }
    this.lifequotecalcservice
      .LifeQuoteCalc(this.lifeQuoteCalcRequest)
      .subscribe(async (data) => {
        this.lifeQuoteCalcResponseValues = data;
        if (this.lifeQuoteCalcResponseValues.apiStatus) {
          await this.lifequotecalcservice.setSolidasSubDetails(
            this.lifeQuoteCalcResponseValues,
          );
          this.aftersubmit.emit(true);
        }
      });
  }
}
