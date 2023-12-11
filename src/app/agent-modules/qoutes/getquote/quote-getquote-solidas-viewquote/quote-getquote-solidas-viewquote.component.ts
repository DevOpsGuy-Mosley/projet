import { CurrencyPipe } from "@angular/common";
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
import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { QuoteGetquoteSuccesspopupComponent } from "../quote-getquote-successpopup/quote-getquote-successpopup.component";
import { CustomerInfos, CustomerShareService } from "&app/@shares";
import { MatDialog } from "@angular/material/dialog";

@Component({
  selector: "app-quote-getquote-solidas-viewquote",
  templateUrl: "./quote-getquote-solidas-viewquote.component.html",
  styleUrls: ["./quote-getquote-solidas-viewquote.component.scss"],
  providers: [DatePipe],
})
export class QuoteGetquoteSolidasViewquoteComponent {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  radiosecnd = true;
  exstpolicy = false;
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

  constructor(
    private datePipe: DatePipe,
    private lifequotecalcservice: LifequotecalcServiceService,
    private currencypipe: CurrencyPipe,
    private customerShareService: CustomerShareService,
    private dialog: MatDialog,
  ) {}

  async onView() {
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

  async SaveQuote() {
    this.isSubmitedLoading = true;
    this.lifeQuoteCalcResponseValues =
      (await this.lifequotecalcservice.getSolidasSubDetails()) as LifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.lifeQuoteCalcResponseValuesObj =
      this.lifeQuoteCalcResponseValues;
    this.saveLifeQuoteValuesReq.customerEmail = this.customer.emailID ?? "";
    (
      await this.lifequotecalcservice.LifeQuoteCalcSave(
        this.saveLifeQuoteValuesReq,
      )
    ).subscribe(async (data) => {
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
        this.dialog.open(QuoteGetquoteSuccesspopupComponent);
      }
    });
  }
}
