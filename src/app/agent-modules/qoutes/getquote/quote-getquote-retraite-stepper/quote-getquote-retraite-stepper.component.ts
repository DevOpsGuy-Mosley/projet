import { Component, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";
import { QuoteGetquoteRetraiteSubscriptionComponent } from "../quote-getquote-retraite-subscription/quote-getquote-retraite-subscription.component";
import { QuoteGetquoteRetraiteViewquoteComponent } from "../quote-getquote-retraite-viewquote/quote-getquote-retraite-viewquote.component";
import { MessageService } from "primeng/api";

import { Router } from "@angular/router";
import {
  LifeQuoteCalcinputs,
  QuoteReferenceValues,
  AZAssurProductQouteCalcs,
  LifeQuoteCalcResponseValues,
  SaveLifeQuoteValuesReq,
  SaveLifeQuoteValuesResp,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { QuoteCreatingConditionsDialogComponent } from "../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-quote-getquote-retraite-stepper",
  templateUrl: "./quote-getquote-retraite-stepper.component.html",
  styleUrls: ["./quote-getquote-retraite-stepper.component.scss"],
  providers: [MessageService],
})
export class QuoteGetquoteRetraiteStepperComponent
  implements OnInit, OnDestroy
{
  @ViewChild("stepper") myStepper: MatStepper;
  @ViewChild(QuoteGetquoteRetraiteSubscriptionComponent)
  childquoteGetquoteRetraiteSubscription: QuoteGetquoteRetraiteSubscriptionComponent;
  @ViewChild(QuoteGetquoteRetraiteViewquoteComponent)
  childquoteGetquoteRetraiteViewquote: QuoteGetquoteRetraiteViewquoteComponent;

  quote = false;
  retage = true;
  selectedTabIndex = 0;
  subscpnstatus = false;
  isSubmitedLoading = false;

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

  constructor(
    private lifequotecalcservice: LifequotecalcServiceService,
    private messageService: MessageService,
    private router: Router,
    private customerShareService: CustomerShareService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.getCustomerSubscript();
    this.onQuoteCreating();
  }

  getCustomerSubscript() {
    this.customerShareService.getCustomer().subscribe((currentCustomer) => {
      this.customer = currentCustomer;
    });
  }

  onQuoteCreating() {
    if (this.customer.emailID === "") {
      this.dialog.open(QuoteCreatingConditionsDialogComponent, {
        disableClose: true,
      });
    }
  }

  aftersubmit(data: boolean) {
    if (data === true) {
      this.childquoteGetquoteRetraiteViewquote.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  async submitsubscription() {
    if (this.retage === false) {
      alert("Minimum duration of the contract is 5 years");
    } else if (this.childquoteGetquoteRetraiteSubscription) {
      await this.childquoteGetquoteRetraiteSubscription.onSubmit();
    }
  }

  onRetAgeValidation(retage: boolean) {
    this.retage = retage;
  }

  CheckSubscpnValidity(data: boolean) {
    this.subscpnstatus = data;
  }

  async SaveQuote() {
    this.isSubmitedLoading = true;
    this.lifeQuoteCalcResponseValues =
      (await this.lifequotecalcservice.getRetraiteSubDetails()) as LifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.lifeQuoteCalcResponseValuesObj =
      this.lifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.customerEmail = this.customer.emailID ?? "";
    (
      await this.lifequotecalcservice.LifeQuoteCalcSave(
        this.saveLifeQuoteValuesReq
      )
    ).subscribe(async (data) => {
      this.saveLifeQuoteValuesResp = data;
      this.isSubmitedLoading = false;

      if (this.saveLifeQuoteValuesResp.apiStatus) {
        this.customerShareService.setCustomer({
          emailID: "",
          firstName: "",
          lastName: "",
          phoneNumber: "",
          dateofBirth: "",
        });
        this.showTopCenter("success", "Success", "Quote Saved Successfully");
      }
    });
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
    this.router.navigate(["Quotes/ManageQuotes"]);
  }

  clear() {
    this.messageService.clear();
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
