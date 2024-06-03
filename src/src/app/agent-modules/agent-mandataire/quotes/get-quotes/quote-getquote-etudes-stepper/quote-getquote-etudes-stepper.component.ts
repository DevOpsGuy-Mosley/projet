import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";

import { MatStepper } from "@angular/material/stepper";

import { QuoteGetquoteEtudesViewquoteComponent } from "../quote-getquote-etudes-viewquote/quote-getquote-etudes-viewquote.component";
import { MessageService } from "primeng/api";

<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-etudes-stepper/quote-getquote-etudes-stepper.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-etudes-stepper/quote-getquote-etudes-stepper.component.ts
import {
  LifeQuoteCalcinputs,
  QuoteReferenceValues,
  AZAssurProductQouteCalcs,
  LifeQuoteCalcResponseValues,
  SaveLifeQuoteValuesReq,
  SaveLifeQuoteValuesResp,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { Errors } from "&app/agent-modules/models/commonDS";

import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";
import { TranslationService } from "&app/@core/utils";
import { formatWord } from "&app/@core/utils/format-words";
import {
  actualAgeCalculation,
  calculateMinAge,
} from "&app/@core/utils/age-calculation";
import { DatePipe } from "@angular/common";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { dateFormat } from "&app/@core/utils/format-date";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-getquote-etudes-stepper",
  templateUrl: "./quote-getquote-etudes-stepper.component.html",
  styleUrls: ["./quote-getquote-etudes-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteEtudesStepperComponent implements OnInit, OnDestroy {
  @ViewChild("stepper") myStepper: MatStepper;

  @ViewChild(QuoteGetquoteEtudesViewquoteComponent)
  childquoteGetquoteEtudesViewquoteComponent: QuoteGetquoteEtudesViewquoteComponent;

  subscriptionEtudesForms: FormGroup;
  ViewEtudesForms: FormGroup;

  subscpnstatus = false;
  quote = false;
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
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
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
  saveLifeQuoteValuesReq: SaveLifeQuoteValuesReq = {
    customerEmail: "",
    lifeQuoteCalcResponseValuesObj: this.lifeQuoteCalcResponseValues,
  };
  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;
  customer: CustomerInfos;
  quoteEtudeForm: FormGroup;
  minactage: number;

  constructor(
    private customerShareService: CustomerShareService,
    private customerService: CustomerServiceService,
    private fb: FormBuilder,
    private translationService: TranslationService,
    public datepipe: DatePipe,
    private _dialogService: DialogService,
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit() {
    this.translationService.handleTranslation();
    this.getCustomerSubscript();
    this.onSelecteSubscriber();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
      this.initialiseFormValues();
    });
  }

  initialiseFormValues() {
    let dateofBirth: Date | string;
    if (typeof this.customer.dateofBirth === "string") {
      dateofBirth = dateFormat(
        this.customer.dateofBirth,
        this.customerService.isLeadSelected,
        this.datepipe,
      );
    } else {
      dateofBirth = this.customer?.dateofBirth;
    }

    const actualAge = actualAgeCalculation(new Date(dateofBirth));

    this.minactage = calculateMinAge(new Date(dateofBirth));
    const genderFormatted = formatWord(this.customer?.gender ?? "");

    if (actualAge < this.minactage) {
      this.quoteEtudeForm
        ?.get("subscriptionEtudesForms")
        ?.get("contlengthFormControl")
        ?.setValidators([Validators.min(this.minactage), Validators.required]);
    }
    this.quoteEtudeForm?.get("subscriptionEtudesForms")?.patchValue({
      genderFormControl: genderFormatted,
      dobFormControl: dateofBirth ?? "",
      contlengthFormControl: this.minactage,
    });
  }

  onSelecteSubscriber() {
    if (this.customer.emailID === "") {
      const dialogRef = this._dialogService.showDialog(
        QuoteCreatingConditionsDialogComponent,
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

  aftersubmit(isSuccefullSubmited: boolean) {
    if (isSuccefullSubmited) {
      this.childquoteGetquoteEtudesViewquoteComponent.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 2;
      }, 1);
    }
  }

  handleQuoteEtudeForms() {
    this.quoteEtudeForm = this.fb.group({
      customerEtudesForms: this.fb.group({
        firstName: ["", Validators.required],
        lastName: ["", Validators.required],
        emailID: ["", [Validators.required, Validators.email]],
        phoneNumber: ["", Validators.required],
      }),

      subscriptionEtudesForms: this.fb.group({
        genderFormControl: ["", Validators.required],
        dobFormControl: ["", Validators.required],
        contlengthFormControl: ["10", Validators.required],
        exstpolicyFormControl: ["No"],
        contrbtndateFormControl: ["", Validators.required],
        termamtFormControl: [""],

        durationFormControl: ["5yr", Validators.required],
        amountFormControl: ["one"],
        initcontrbtnFormControl: [""],
        currentcontrbtnFormControl: [""],
        newcontrbtnFormControl: ["10000"],
        monthlycontrbtnFormControl: ["10000"],
      }),

      quoteEtudesViewForm: this.fb.group({
        productFormControl: [{ value: "", disabled: true }],
        planFormControl: [{ value: "", disabled: true }],
        currentcontrbnFormControl: [{ value: "", disabled: true }],
        newcontrbnFormControl: [{ value: "", disabled: true }],
        difference1FormControl: [{ value: "", disabled: true }],
        contrbnFormControl: [{ value: "", disabled: true }],
        withcurrentcontrbnFormControl: [{ value: "", disabled: true }],
        withnewcontrbnFormControl: [{ value: "", disabled: true }],
        difference2FormControl: [{ value: "", disabled: true }],
        termsavingsFormControl: [{ value: "", disabled: true }],
        withcurrentcontrbn2FormControl: [{ value: "", disabled: true }],
        withnewcontrbn2FormControl: [{ value: "", disabled: true }],
        difference3FormControl: [{ value: "", disabled: true }],
        totalcontrbnFormControl: [{ value: "", disabled: true }],
        genderFormControl: [{ value: "", disabled: true }],
        ageFormControl: [{ value: "", disabled: true }],
        deathFormControl: [{ value: "", disabled: true }],
        termFormControl: [{ value: "", disabled: true }],
        monthFormControl: [{ value: "", disabled: true }],
        loadingFormControl: [{ value: "", disabled: true }],
        revaluationFormControl: [{ value: "", disabled: true }],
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
