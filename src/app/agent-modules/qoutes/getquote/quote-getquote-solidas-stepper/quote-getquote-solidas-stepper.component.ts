import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { QuoteGetquoteSolidasSubscriptionComponent } from "../quote-getquote-solidas-subscription/quote-getquote-solidas-subscription.component";
import { QuoteGetquoteSolidasViewquoteComponent } from "../quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component";
import { MessageService } from "primeng/api";
import { MatDialog } from "@angular/material/dialog";
import {
  AZAssurProductQouteCalcs,
  Gender,
  LifeQuoteCalcResponseValues,
  LifeQuoteCalcinputs,
  QuoteReferenceValues,
  SaveLifeQuoteValuesResp,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { Errors } from "&app/agent-modules/models/commonDS";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { TranslationService } from "&app/@core/utils";
import { formatWord } from "&app/@core/utils/format-words";
import { CommonService } from "&app/agent-modules/commonutilservices/common.service";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";

@Component({
  selector: "app-quote-getquote-solidas-stepper",
  templateUrl: "./quote-getquote-solidas-stepper.component.html",
  styleUrls: ["./quote-getquote-solidas-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteSolidasStepperComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteGetquoteSolidasSubscriptionComponent)
  childquoteGetquoteSolidasViewquote: QuoteGetquoteSolidasViewquoteComponent;

  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };

  quoteReferenceValues: QuoteReferenceValues = {
    autoKey: 0,
    productName: "",
    nUM_PROD: 0,
    planName: "",
    nUM_REGIME: 0,
    tX_GEST: 0,
    tX_ACQ: 0,
    tX_CHARG: 0,
    tX_TAXE: 0,
    pRIME_DC_AN: 0,
    pRIME_TIRAGE: 0,
    tXINT_SIMUL: 0,
    initialContribution: 0,
    term_yrs: 0,
    quoteValidity: 0,
    renteFuneral: 0,
  };

  aZAssurProductQouteCalcs: AZAssurProductQouteCalcs = {
    haveExistingpolicy: false,
    genderType: 0,
    productCode: 0,
    plansCode: 0,
    subscriptionType: 0,
    date_simulation: "",
    age_ret: 0,
    age_act: 0,
    date_naissance: "",
    apport: 0,
    cot_old: 0,
    cot_deces: 0,
    cot_new: 0,
    terme: "",
    date_deb_cot: "",
    tx_charg: 0,
    tx_reval: 0,
    i_an: 0,
    i_mois: 0,
    i_quart: 0,
    uo_old: 0,
    uo_new: 0,
    q_mois: 0,
    q_an: 0,
    duree_cot_rest: 0,
    duree_garDC_restante: 0,
    cot_dec_reval: 0,
    cotAmountCurrent: 0,
    cotAmountNew: 0,
    cotAmountDiff: 0,
    cotTermSavingsCur: 0,
    cotTermSavingsNew: 0,
    cotTermSavingsDiff: 0,
    cotAccumulationCur: 0,
    cotAccumulationNew: 0,
    cotAccumulationDiff: 0,
    epargne_terme: 0,
    benefitsCot_new: 0,
    benefitsContri_diff: 0,
    quoteReferenceValuesObj: this.quoteReferenceValues,
  };

  lifeQuoteCalcinputs: LifeQuoteCalcinputs = {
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

  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues = {
    gender: 0,
    subscriptionType: 0,
    product: "",
    plan: 0,
    curntContr: 0,
    newContr: 0,
    contrDifference: 0,
    termSavWthCurntContr: 0,
    termSavWthNewContr: 0,
    termSavDifference: 0,
    accumulationWthCurntContr: 0,
    accumulationWthNewContr: 0,
    accumulationDifference: 0,
    annualdeathpremium: 0,
    actualAge: 0,
    remainingYears: 0,
    remainingMonths: 0,
    termofcontract: "",
    loadingrate: 0,
    revaluationrate: 0,
    benefitsContr: 0,
    benefitTermSav: 0,
    benefitAccumulation: 0,
    benefitoldContr: 0,
    benefitNewContr: 0,
    benefitContrDifference: 0,
    lifeQuoteCalcinputsObj: this.lifeQuoteCalcinputs,
    lifeQuoteCalculatedValuesObj: this.aZAssurProductQouteCalcs,
    apiStatus: false,
    apiErrorDtls: this.errors,
  };

  quote = false;
  subscpnstatus = false;
  exstpolicy = false;
  radiosecnd = true;
  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;
  customer: CustomerInfos;
  quoteSolidasForm: FormGroup;

  constructor(
    private dialog: MatDialog,
    private currencypipe: CurrencyPipe,
    private datePipe: DatePipe,
    private lifequotecalcservice: LifequotecalcServiceService,
    private customerShareService: CustomerShareService,
    private fb: FormBuilder,
    private translationService: TranslationService,
    private commonService: CommonService,
    private customerServiceService: CustomerServiceService,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.getCustomerSubscript();
    this.onSelecteSubscriber();
    // const dialogRef = this.dialog.open(EditLeadToCustomerComponent, {
    //   width: "50%",
    // });
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });

    this.initialiseFormValues();
  }

  initialiseFormValues() {
    let dateofBirth: Date | string;
    if (typeof this.customer.dateofBirth === "string") {
      dateofBirth = this.commonService.stringToDate(
        this.customer?.dateofBirth,
        "dd-MM-yyyy",
        "-",
      );
    } else {
      dateofBirth = this.customer?.dateofBirth;
    }
    const genderFormatted = formatWord(this.customer?.gender ?? "");

    this.quoteSolidasForm?.get("formSolidasSubscription")?.patchValue({
      genderFormControl: genderFormatted,
      dobFormControl: dateofBirth ?? "",
    });
  }

  onSelecteSubscriber() {
    if (this.customer.emailID === "") {
      const dialogRef = this.dialog.open(
        QuoteCreatingConditionsDialogComponent,
        {
          disableClose: true,
        },
      );

      dialogRef?.afterClosed().subscribe(() => {
        this.getCustomerSubscript();
      });
    } else {
      this.getCustomerSubscript();
    }
  }

  CheckSubscpnValidity(data: boolean) {
    this.subscpnstatus = data;
  }

  aftersubmit(isSaved: boolean) {
    if (isSaved && this.isAlreadyCustomer()) {
      this.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    } else {
      const dialogRef = this.dialog.open(EditLeadToCustomerComponent, {
        width: "50%",
      });

      dialogRef?.afterClosed().subscribe(() => {
        this.onView();
        setTimeout(() => {
          this.myStepper.selectedIndex = 2;
        }, 1);
      });
    }
  }

  isAlreadyCustomer() {
    let status = false;
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe((value: any) => {
        console.log("value", value);
        status = value.status;
      });
    return status;
  }

  onView() {
    setTimeout(async () => {
      this.lifeQuoteCalcResponseValues =
        (await this.lifequotecalcservice.getSolidasSubDetails()) as LifeQuoteCalcResponseValues;
      if (
        this.lifeQuoteCalcResponseValues.curntContr != 0 &&
        this.lifeQuoteCalcResponseValues.newContr != 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType == 0
      ) {
        this.exstpolicy = true;
        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = "Féminin";
        }

        const remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          "Ans " +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          "Mois ";
        const loadingrate: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + " % ";
        const revaluationrate: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + " % ";

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              currentcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.curntContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.newContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              newcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.newContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.contrDifference) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              difference1FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.contrDifference
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              withcurrentcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthCurntContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.termSavWthNewContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              withnewcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthNewContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.termSavDifference) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              difference2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavDifference
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              withcurrentcontrbn2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthCurntContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.accumulationWthNewContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              withnewcontrbn2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthNewContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.accumulationDifference) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              difference3FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationDifference
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              deathFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.annualdeathpremium
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          deathbenefitFormControl: this.lifeQuoteCalcResponseValues.plan,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          monthFormControl: remaining,
          loadingFormControl: loadingrate,
          revaluationFormControl: revaluationrate,
        });
      } else if (
        this.lifeQuoteCalcResponseValues.curntContr != 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType == 0
      ) {
        this.exstpolicy = false;
        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = "Féminin";
        }
        const remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          " Ans " +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          " Mois ";
        const loadingrate: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + " % ";
        const revaluationrate: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + " % ";

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              contribnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.curntContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              termFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthCurntContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              accumulationFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthCurntContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              deathFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.annualdeathpremium
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.plan) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              deathbenefitFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.plan
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          // deathbenefitFormControl: this.lifeQuoteCalcResponseValues.plan,
          // contribnFormControl: this.lifeQuoteCalcResponseValues.curntContr,
          // termFormControl: this.lifeQuoteCalcResponseValues.termSavWthCurntContr,
          // accumulationFormControl: this.lifeQuoteCalcResponseValues.accumulationWthCurntContr,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          // deathFormControl: this.lifeQuoteCalcResponseValues.annualdeathpremium,
          // termcontFormControl: this.lifeQuoteCalcResponseValues.termofcontract,
          monthFormControl: remaining,
          loadingFormControl: loadingrate,
          revaluationFormControl: revaluationrate,
        });
      } else if (this.lifeQuoteCalcResponseValues.subscriptionType == 1) {
        this.exstpolicy = false;
        this.radiosecnd = false;
        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = "Féminin";
        }
        const remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          " Ans " +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          " Mois ";
        const loadingrate: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + " % ";
        const revaluationrate: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + " % ";

        if (this.lifeQuoteCalcResponseValues.benefitTermSav) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              termFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.benefitTermSav
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.benefitsContr) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              contribnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.benefitsContr
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              deathFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.annualdeathpremium
                  .toString()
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

        if (this.lifeQuoteCalcResponseValues.plan) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue(
            {
              deathbenefitFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.plan
                  .toString()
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
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteSolidasForm.get("solidasViewQuoteForms")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          // deathbenefitFormControl: this.lifeQuoteCalcResponseValues.plan,
          // termFormControl: this.lifeQuoteCalcResponseValues.benefitTermSav,
          // contribnFormControl: this.lifeQuoteCalcResponseValues.benefitsContr,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          // deathFormControl: this.lifeQuoteCalcResponseValues.annualdeathpremium,
          // termcontFormControl: this.lifeQuoteCalcResponseValues.termofcontract,
          monthFormControl: remaining,
          loadingFormControl: loadingrate,
          revaluationFormControl: revaluationrate,
        });
      }
    }, 1);
  }

  handleQuoteEtudeForms() {
    this.quoteSolidasForm = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      formSolidasSubscription: this.fb.group({
        genderFormControl: ["", Validators.required],
        initcontrbtnFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        contlengthFormControl: ["10", Validators.required],
        deathFormControl: ["", Validators.required],
        exstsolidasFormControl: [""],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: [""],
        monthlycontrbtnFormControl: [""],
        contrbtndateFormControl: [""],
        termsvgFormControl: [""],
      }),

      solidasViewQuoteForms: this.fb.group({
        productFormControl: [""],
        deathbenefitFormControl: [""],
        currentcontrbnFormControl: [""],
        newcontrbnFormControl: [""],
        difference1FormControl: [""],
        contribnFormControl: [""],
        withcurrentcontrbnFormControl: [""],
        withnewcontrbnFormControl: [""],
        difference2FormControl: [""],
        termFormControl: [""],
        withcurrentcontrbn2FormControl: [""],
        withnewcontrbn2FormControl: [""],
        difference3FormControl: [""],
        accumulationFormControl: [""],
        genderFormControl: [""],
        ageFormControl: [""],
        deathFormControl: [""],
        termcontFormControl: [""],
        monthFormControl: [""],
        loadingFormControl: [""],
        revaluationFormControl: [""],
      }),
    });
  }

  ngOnDestroy() {
    this.customerShareService.setCustomer({
      emailID: "",
      firstName: "",
      lastName: "",
      phoneNumber: "",
      dateofBirth: "",
    });
  }
}
