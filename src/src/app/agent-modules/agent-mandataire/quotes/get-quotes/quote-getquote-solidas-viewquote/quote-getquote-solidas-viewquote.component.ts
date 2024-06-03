import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DatePipe } from "@angular/common";
import {
  AZAssurProductQouteCalcs,
  LifeQuoteCalcResponseValues,
  LifeQuoteCalcinputs,
  QuoteReferenceValues,
  SaveLifeQuoteValuesReq,
  SaveLifeQuoteValuesResp,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/get-quotes/quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/getquote/quote-getquote-solidas-viewquote/quote-getquote-solidas-viewquote.component.ts
import { SouscriberType } from "&app/agent-modules/models";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-getquote-solidas-viewquote",
  templateUrl: "./quote-getquote-solidas-viewquote.component.html",
  styleUrls: ["./quote-getquote-solidas-viewquote.component.scss"],
  providers: [DatePipe],
})
export class QuoteGetquoteSolidasViewquoteComponent {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  @Input() radiosecnd: boolean;
  @Input() exstpolicy: boolean;

  isSubmitedLoading = false;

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

  saveLifeQuoteValuesReq: SaveLifeQuoteValuesReq = {
    customerEmail: "",
    lifeQuoteCalcResponseValuesObj: this.lifeQuoteCalcResponseValues,
  };

  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;
  @Input() customer: CustomerInfos;
  @Input() quoteSolidasForm: FormGroup;
  souscriberType = SouscriberType;

  constructor(
    private lifequotecalcservice: LifequotecalcServiceService,
    private customerShareService: CustomerShareService,
    private _dialogService: DialogService,
    private customerServiceService: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
  ) {}

  SaveQuote() {
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe({
        next: () => {
          const dialogRef = this._dialogService.showDialog(
            EditLeadToCustomerComponent,
            { email: this.customer.emailID },
          );

          dialogRef.afterClosed().subscribe((value) => {
            if (value.isUpdateData) {
              this.lifeQuoteCalcSave(value?.email);
            }
          });
        },
        error: () => {
          this.lifeQuoteCalcSave();
        },
      });
  }

  async lifeQuoteCalcSave(email?: string) {
    this.isSubmitedLoading = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.lifeQuoteCalcResponseValues =
      (await this.lifequotecalcservice.getSolidasSubDetails()) as LifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.lifeQuoteCalcResponseValuesObj =
      this.lifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.customerEmail = email
      ? email
      : this.customer.emailID ?? "";

    (
      await this.lifequotecalcservice.LifeQuoteCalcSave(
        this.saveLifeQuoteValuesReq,
      )
    ).subscribe({
      next: (data) => {
        this.basicLoaderService.handleBundleLoading(false);
        this.isSubmitedLoading = false;
        this.saveLifeQuoteValuesResp = data;
        if (this.saveLifeQuoteValuesResp.apiStatus) {
          this.customerShareService.setCustomer({
            emailID: "",
            firstName: "",
            lastName: "",
            phoneNumber: "",
            dateofBirth: "",
          });
          this._dialogService.showDialog(QuoteGetquoteSuccesspopupComponent);
        }
      },
      error: () => {
        this.isSubmitedLoading = false;
        this.basicLoaderService.handleBundleLoading(false);
      },
    });
  }
}
