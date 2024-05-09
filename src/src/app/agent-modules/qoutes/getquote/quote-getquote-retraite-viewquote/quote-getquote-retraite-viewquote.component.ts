import { PATH_QUOTES } from "&app/@core/utils";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import {
  AZAssurProductQouteCalcs,
  LifeQuoteCalcResponseValues,
  LifeQuoteCalcinputs,
  QuoteReferenceValues,
  SaveLifeQuoteValuesReq,
  SaveLifeQuoteValuesResp,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import { CustomerServiceService } from "&app/agent-modules/services/customer-service.service";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { Router } from "@angular/router";
import { MessageService } from "primeng/api";
import { EditLeadToCustomerComponent } from "../edit-lead-to-customer/edit-lead-to-customer.component";
import { MatDialog } from "@angular/material/dialog";
import { BasicLoaderService } from "&app/@shares/services/basic-loaders/basic-loader.service";

@Component({
  selector: "app-quote-getquote-retraite-viewquote",
  templateUrl: "./quote-getquote-retraite-viewquote.component.html",
  styleUrls: ["./quote-getquote-retraite-viewquote.component.scss"],
  providers: [DatePipe],
})
export class QuoteGetquoteRetraiteViewquoteComponent {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  exstpolicy = false;
  radioselection = true;

  @Input() quoteRetraiteForm: FormGroup;
  @Input() customer: CustomerInfos;
  isSubmitedLoading = false;
  saveLifeQuoteValuesResp: SaveLifeQuoteValuesResp;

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

  constructor(
    private datePipe: DatePipe,
    private lifequotecalcservice: LifequotecalcServiceService,
    private currencypipe: CurrencyPipe,
    private customerShareService: CustomerShareService,
    private messageService: MessageService,
    private router: Router,
    private customerServiceService: CustomerServiceService,
    private basicLoaderService: BasicLoaderService,
    private dialog: MatDialog,
  ) {}

  onView() {
    setTimeout(() => {
      this.lifeQuoteCalcResponseValues =
        this.lifequotecalcservice.getRetraiteSubDetails() as LifeQuoteCalcResponseValues;

      if (
        this.lifeQuoteCalcResponseValues.curntContr !== 0 &&
        this.lifeQuoteCalcResponseValues.newContr !== 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType === 0
      ) {
        this.exstpolicy = true;
        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender === Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender === Gender.Female) {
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          // currentcontrbnFormControl: this.lifeQuoteCalcResponseValues.curntContr,
          // newcontrbnFormControl: this.lifeQuoteCalcResponseValues.newContr,
          // difference1FormControl: this.lifeQuoteCalcResponseValues.contrDifference,
          // withcurrentcontrbnFormControl: this.lifeQuoteCalcResponseValues.termSavWthCurntContr,
          // withnewcontrbnFormControl: this.lifeQuoteCalcResponseValues.termSavWthNewContr,
          // difference2FormControl: this.lifeQuoteCalcResponseValues.termSavDifference,
          // withcurrentcontrbn2FormControl: this.lifeQuoteCalcResponseValues.accumulationWthCurntContr,
          // withnewcontrbn2FormControl: this.lifeQuoteCalcResponseValues.accumulationWthNewContr,
          // difference3FormControl: this.lifeQuoteCalcResponseValues.accumulationDifference,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,

          // termcontFormControl: this.lifeQuoteCalcResponseValues.termofcontract,
          monthFormControl: remaining,
          loadingFormControl: loadingrate,
          revaluationFormControl: revaluationrate,
        });
      } else if (
        this.lifeQuoteCalcResponseValues.curntContr !== 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType == 0
      ) {
        this.exstpolicy = false;

        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender === Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender === Gender.Female) {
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          // contribnFormControl: this.lifeQuoteCalcResponseValues.curntContr,
          // termFormControl: this.lifeQuoteCalcResponseValues.termSavWthCurntContr,
          // accumulationFormControl: this.lifeQuoteCalcResponseValues.accumulationWthCurntContr,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          // termcontFormControl: this.lifeQuoteCalcResponseValues.termofcontract,
          monthFormControl: remaining,
          loadingFormControl: loadingrate,
          revaluationFormControl: revaluationrate,
        });
      } else if (this.lifeQuoteCalcResponseValues.subscriptionType === 1) {
        this.exstpolicy = false;
        this.radioselection = false;
        let gender = "";
        if (this.lifeQuoteCalcResponseValues.gender === Gender.Male) {
          gender = "Masculin";
        } else if (this.lifeQuoteCalcResponseValues.gender === Gender.Female) {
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

        if (this.lifeQuoteCalcResponseValues.benefitsContr) {
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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

        if (this.lifeQuoteCalcResponseValues.benefitTermSav) {
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue(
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
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy",
            ),
          });
        }

        this.quoteRetraiteForm?.get("retraiteViewQuoteForms")?.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          // contribnFormControl: this.lifeQuoteCalcResponseValues.benefitsContr,
          // termFormControl: this.lifeQuoteCalcResponseValues.benefitTermSav,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          // termcontFormControl: this.lifeQuoteCalcResponseValues.termofcontract,
          monthFormControl: remaining,
          loadingFormControl: loadingrate,
          revaluationFormControl: revaluationrate,
        });
      }
    }, 1);
  }

  showTopCenter(severity = "success", summary: string, detail: string) {
    this.messageService.add({
      key: "tc",
      severity: severity,
      summary: summary,
      detail: detail,
      life: 3000,
    });
    this.router.navigate([PATH_QUOTES.manageQuotes]);
  }

  clear() {
    this.messageService.clear();
  }

  SaveQuote() {
    this.customerServiceService
      .uniqueCustomerEmailValidators(this.customer.emailID)
      .subscribe({
        next: () => {
          this.dialog.open(EditLeadToCustomerComponent, {
            data: { email: this.customer.emailID },
            width: "50%",
            disableClose: true,
          });
        },
        error: () => {
          this.lifeQuoteCalcSave();
        },
      });
  }

  lifeQuoteCalcSave() {
    this.isSubmitedLoading = true;
    this.basicLoaderService.handleBundleLoading(true);
    this.lifeQuoteCalcResponseValues =
      this.lifequotecalcservice.getRetraiteSubDetails() as LifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.lifeQuoteCalcResponseValuesObj =
      this.lifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.customerEmail = this.customer.emailID || "";
    this.lifequotecalcservice
      .LifeQuoteCalcSave(this.saveLifeQuoteValuesReq)
      .subscribe({
        next: (data) => {
          this.saveLifeQuoteValuesResp = data;
          this.isSubmitedLoading = false;
          this.basicLoaderService.handleBundleLoading(false);

          if (this.saveLifeQuoteValuesResp.apiStatus) {
            this.customerShareService.setCustomer({
              emailID: "",
              firstName: "",
              lastName: "",
              phoneNumber: "",
              dateofBirth: "",
            });
            this.showTopCenter(
              "success",
              "Success",
              "Quote Saved Successfully",
            );
          }
        },
        error: () => {
          this.basicLoaderService.handleBundleLoading(false);
          this.isSubmitedLoading = false;
        },
      });
  }
}
