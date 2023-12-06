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
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDatepickerInputEvent } from "@angular/material/datepicker";
import { QuoteGetquoteRetraiteViewquoteComponent } from "../quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";

@Component({
  selector: "app-quote-getquote-retraite-subscription",
  templateUrl: "./quote-getquote-retraite-subscription.component.html",
  styleUrls: ["./quote-getquote-retraite-subscription.component.scss"],
  providers: [DatePipe, ValidateDateOfBirthService],
})
export class QuoteGetquoteRetraiteSubscriptionComponent
  implements OnInit, OnDestroy
{
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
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

  myFormRetraiteSubscription: FormGroup;
  dobfounddob1formcontrol = false;
  dobform: boolean;

  @Output()
  RetAgeValidation: EventEmitter<boolean> = new EventEmitter<boolean>();

  constructor(
    private CustomerService: CustomerServiceService,
    private formBuilder: FormBuilder,
    private lifequotecalcservice: LifequotecalcServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    public validateDateOfBirthService: ValidateDateOfBirthService
  ) {
    this.dateAdapter.setLocale("en-GB");
    this.handleRetraiteSubscriptionForms();
  }

  ngOnInit() {
    if (this.CustomerService.getnavigation === "lead") {
      if (
        this.CustomerService.getLeadDob() === null ||
        this.CustomerService.getLeadDob() === ""
      ) {
        this.dobfounddob1formcontrol = false;
      } else {
        this.dobfounddob1formcontrol = true;
        this.myFormRetraiteSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      }
    } else if (this.CustomerService.getnavigation === "czone") {
      this.customerdob = this.CustomerService.getDob();
      if (this.customerdob != null) {
        this.customdob = this.datepipe.transform(
          this.customerdob,
          "dd-MM-yyyy"
        ) as string;
        this.dobfounddob1formcontrol = true;
        this.myFormRetraiteSubscription.patchValue({
          dob1FormControl: this.customdob,
          dob2FormControl: this.customdob,
        });
      } else {
        this.dobfounddob1formcontrol = false;
      }
    } else {
      this.dobfounddob1formcontrol = false;
      this.myFormRetraiteSubscription.patchValue({
        dob1FormControl: "",
        dob2FormControl: "",
      });
    }

    this.myFormRetraiteSubscription
      .get("gender1FormControl")
      ?.setValidators([Validators.required]);
    this.myFormRetraiteSubscription
      .get("dob1FormControl")
      ?.setValidators([Validators.required]);
    this.myFormRetraiteSubscription
      .get("exstretFormControl")
      ?.setValidators([Validators.required]);
    this.myFormRetraiteSubscription
      .get("contrbtndate1FormControl")
      ?.setValidators([Validators.required]);
    this.myFormRetraiteSubscription.updateValueAndValidity();

    this.myFormRetraiteSubscription.valueChanges.subscribe(() => {
      if (this.myFormRetraiteSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);

    const maxDate1 = new Date();
    this.maxDate1.setFullYear(maxDate1.getFullYear() - 18);

    this.myFormRetraiteSubscription.valueChanges.subscribe((form) => {
      if (form.initcontrbtn1FormControl) {
        this.myFormRetraiteSubscription.patchValue(
          {
            initcontrbtn1FormControl: this.currencypipe.transform(
              form.initcontrbtn1FormControl
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.currentcontrbtnFormControl) {
        this.myFormRetraiteSubscription.patchValue(
          {
            currentcontrbtnFormControl: this.currencypipe.transform(
              form.currentcontrbtnFormControl
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.newcontrbtnFormControl) {
        this.myFormRetraiteSubscription.patchValue(
          {
            newcontrbtnFormControl: this.currencypipe.transform(
              form.newcontrbtnFormControl.replace(/\D/g, "").replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.monthlycontrbtnFormControl) {
        this.myFormRetraiteSubscription.patchValue(
          {
            monthlycontrbtnFormControl: this.currencypipe.transform(
              form.monthlycontrbtnFormControl
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.initcontrbtn2FormControl) {
        this.myFormRetraiteSubscription.patchValue(
          {
            initcontrbtn2FormControl: this.currencypipe.transform(
              form.initcontrbtn2FormControl
                .replace(/\D/g, "")
                .replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }

      if (form.defndbnftFormControl) {
        this.myFormRetraiteSubscription.patchValue(
          {
            defndbnftFormControl: this.currencypipe.transform(
              form.defndbnftFormControl.replace(/\D/g, "").replace(/^ +/, ""),
              "CAD",
              "",
              "1.0-0",
              "fr"
            ),
          },
          { emitEvent: false }
        );
      }
    });
  }

  ngOnDestroy() {
    this.CustomerService.setnavigatio("getquote");
  }

  onChange(value: { value: string }) {
    this.quotationselection = value.value;

    if (this.quotationselection === "1") {
      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls["age1FormControl"].setValidators(
        [Validators.required]
      );
      this.myFormRetraiteSubscription
        .get("age1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("defndbnftFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("defndbnftFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls[
        "age2FormControl"
      ].removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("age2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.updateValueAndValidity();
    } else if (this.quotationselection == "2") {
      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("defndbnftFormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("defndbnftFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls["age2FormControl"].setValidators(
        [Validators.required]
      );
      this.myFormRetraiteSubscription
        .get("age2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls[
        "age1FormControl"
      ].removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("age1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.updateValueAndValidity();
    }
  }

  onPolicyChange(value: string) {
    this.contractselection = value;

    if (this.myFormRetraiteSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormRetraiteSubscription.valueChanges.subscribe(() => {
      if (this.myFormRetraiteSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });

    if (this.quotationselection === "1" && this.contractselection === "Yes") {
      this.myFormRetraiteSubscription
        .get("currentcontrbtn1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("currentcontrbtn1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("newcontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ])
        );
      this.myFormRetraiteSubscription
        .get("newcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("monthlycontrbtnFormControl")
        ?.setValidators(null);
      this.myFormRetraiteSubscription
        .get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();
    } else if (
      this.quotationselection === "1" &&
      this.contractselection === "No"
    ) {
      this.myFormRetraiteSubscription
        .get("monthlycontrbtnFormControl")
        ?.setValidators(
          Validators.compose([
            Validators.required,
            this.lifequotecalcservice.greaterthantenthousandValidator(),
          ])
        );
      this.myFormRetraiteSubscription
        .get("monthlycontrbtnFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("currentcontrbtnFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("currentcontrbtnFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("newcontrbtnFormControl")
        ?.setValidators(null);
      this.myFormRetraiteSubscription
        .get("newcontrbtnFormControl")
        ?.updateValueAndValidity();
    }
  }

  dobinput(event: MatDatepickerInputEvent<Date>) {
    const dob: Date = event.value || new Date();
    const yearofBirth: number = dob.getFullYear();
    const today: number = new Date().getFullYear();
    const actage: number = today - yearofBirth;
    this.minactage = actage + 5;

    if (
      this.retage > this.minactage &&
      this.quotationselection === "1" &&
      (this.contractselection === "Yes" || this.contractselection === "No")
    ) {
      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("initcontrbtn1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("initcontrbtn1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("initcontrbtn2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("initcontrbtn2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls["age1FormControl"].setValidators(
        [Validators.min(this.minactage), Validators.required]
      );
      this.myFormRetraiteSubscription.controls[
        "age2FormControl"
      ].removeValidators([Validators.required]);

      this.myFormRetraiteSubscription
        .get("age1FormControl")
        ?.updateValueAndValidity();
      this.myFormRetraiteSubscription
        .get("age2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.updateValueAndValidity();
    } else if (
      this.retage < this.minactage &&
      this.quotationselection === "2"
    ) {
      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("initcontrbtn2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("initcontrbtn2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("defndbnftFormControl")
        ?.setValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("defndbnftFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("gender1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("initcontrbtn1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("initcontrbtn1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("dob1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("exstretFormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("contrbtndate1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls["age2FormControl"].setValidators(
        [Validators.min(this.minactage), Validators.required]
      );
      this.myFormRetraiteSubscription
        .get("age2FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.controls[
        "age1FormControl"
      ].removeValidators([Validators.required]);
      this.myFormRetraiteSubscription
        .get("age1FormControl")
        ?.updateValueAndValidity();

      this.myFormRetraiteSubscription.updateValueAndValidity();
    }
  }

  retagevalidation(retage: string) {
    if (
      (Number(retage) > this.minactage && this.quotationselection === "1") ||
      (Number(retage) > this.minactage && this.quotationselection === "2")
    ) {
      this.RetAgeValidation.emit(true);
    } else {
      this.RetAgeValidation.emit(false);
      alert("Minimum duration of the contract is 5 years");
    }

    if (this.myFormRetraiteSubscription.valid) {
      this.inputChanged.emit(true);
    } else {
      this.inputChanged.emit(false);
    }

    this.myFormRetraiteSubscription.valueChanges.subscribe(() => {
      if (this.myFormRetraiteSubscription.valid) {
        this.inputChanged.emit(true);
      } else {
        this.inputChanged.emit(false);
      }
    });
  }

  async onSubmit() {
    if (
      this.myFormRetraiteSubscription.valid &&
      this.quotationselection === "1"
    ) {
      if (
        this.myFormRetraiteSubscription.value.gender1FormControl === "Female"
      ) {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.myFormRetraiteSubscription.value.gender1FormControl === "Male"
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      const number = Number(
        this.myFormRetraiteSubscription.value.initcontrbtn1FormControl.replace(
          /[^0-9]+/g,
          ""
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = number;
      this.lifeQuoteCalcinputsobj.dOB =
        this.myFormRetraiteSubscription.value.dob1FormControl;

      let exstretFormControl = false;
      if (this.myFormRetraiteSubscription.value.exstretFormControl === "Yes") {
        exstretFormControl = true;
        const curntMonthContribution = Number(
          this.myFormRetraiteSubscription.value.currentcontrbtnFormControl.replace(
            /[^0-9]+/g,
            ""
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution =
          curntMonthContribution;
        const number = Number(
          this.myFormRetraiteSubscription.value.newcontrbtnFormControl.replace(
            /[^0-9]+/g,
            ""
          )
        );
        this.lifeQuoteCalcinputsobj.newMonthContribution = number;
      } else if (
        this.myFormRetraiteSubscription.value.exstretFormControl === "No"
      ) {
        exstretFormControl = false;
        const number = Number(
          this.myFormRetraiteSubscription.value.monthlycontrbtnFormControl.replace(
            /[^0-9]+/g,
            ""
          )
        );
        this.lifeQuoteCalcinputsobj.curntMonthContribution = number;
        this.lifeQuoteCalcinputsobj.newMonthContribution = 0;
      }
      this.lifeQuoteCalcinputsobj.haveExistingpolicy = exstretFormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 0;

      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.myFormRetraiteSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcinputsobj.productcode = 12;
      this.lifeQuoteCalcinputsobj.plancode = 85;
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.myFormRetraiteSubscription.value.age1FormControl;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      const dOB: Date = this.myFormRetraiteSubscription.value.dob1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

      const contributionStartDate: Date =
        this.myFormRetraiteSubscription.value.contrbtndate1FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";
    } else if (
      this.myFormRetraiteSubscription.valid &&
      this.quotationselection === "2"
    ) {
      if (
        this.myFormRetraiteSubscription.value.gender2FormControl === "Female"
      ) {
        this.lifeQuoteCalcinputsobj.gender = 1;
      } else if (
        this.myFormRetraiteSubscription.value.gender2FormControl === "Male"
      ) {
        this.lifeQuoteCalcinputsobj.gender = 0;
      }
      const initialContribution = Number(
        this.myFormRetraiteSubscription.value.initcontrbtn2FormControl.replace(
          /[^0-9]+/g,
          ""
        )
      );
      this.lifeQuoteCalcinputsobj.initialContribution = initialContribution;
      this.lifeQuoteCalcinputsobj.dOB =
        this.myFormRetraiteSubscription.value.dob2FormControl;
      this.lifeQuoteCalcinputsobj.contributionStartDate =
        this.myFormRetraiteSubscription.value.contrbtndate2FormControl;
      const number = Number(
        this.myFormRetraiteSubscription.value.defndbnftFormControl.replace(
          /[^0-9]+/g,
          ""
        )
      );
      this.lifeQuoteCalcinputsobj.benafitsAmount = number;
      this.lifeQuoteCalcinputsobj.productcode = 12;
      this.lifeQuoteCalcinputsobj.plancode = 85;
      this.lifeQuoteCalcinputsobj.retirementAge =
        this.myFormRetraiteSubscription.value.age2FormControl;
      this.lifeQuoteCalcinputsobj.subscriptionType = 1;

      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj =
        this.lifeQuoteCalcinputsobj;

      const dOB: Date = this.myFormRetraiteSubscription.value.dob2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.dOB =
        this.datepipe.transform(dOB, "yyyy-MM-dd") || "";

      const contributionStartDate: Date =
        this.myFormRetraiteSubscription.value.contrbtndate2FormControl;
      this.lifeQuoteCalcRequest.lifeQuoteCalcinputsobj.contributionStartDate =
        this.datepipe.transform(contributionStartDate, "yyyy-MM-dd") || "";
    }

    (
      await this.lifequotecalcservice.LifeQuoteCalc(this.lifeQuoteCalcRequest)
    ).subscribe(async (data) => {
      this.lifeQuoteCalcResponseValues = data;
      if (this.lifeQuoteCalcResponseValues.apiStatus) {
        await this.lifequotecalcservice.setRetraiteSubDetails(
          this.lifeQuoteCalcResponseValues
        );
        this.aftersubmit.emit(true);
      }
    });
  }

  handleRetraiteSubscriptionForms() {
    this.myFormRetraiteSubscription = this.formBuilder.group({
      gender1FormControl: [""],
      initcontrbtn1FormControl: [""],
      dob1FormControl: [""],
      age1FormControl: ["60"],
      exstretFormControl: [""],
      currentcontrbtnFormControl: [""],
      newcontrbtnFormControl: ["10000"],
      monthlycontrbtnFormControl: ["10000"],
      contrbtndate1FormControl: [""],
      gender2FormControl: [""],
      initcontrbtn2FormControl: ["0"],
      dob2FormControl: [""],
      age2FormControl: ["60"],
      contrbtndate2FormControl: [""],
      defndbnftFormControl: [""],
    });
  }
}
