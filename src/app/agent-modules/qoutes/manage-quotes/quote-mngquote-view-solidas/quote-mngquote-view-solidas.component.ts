import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import {
  QuoteReferenceValues,
  AZAssurProductQouteCalcs,
  LifeQuoteCalcinputs,
  LifeQuoteCalcResponseValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { ViewLifeQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-view-solidas",
  templateUrl: "./quote-mngquote-view-solidas.component.html",
  styleUrls: ["./quote-mngquote-view-solidas.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteViewSolidasComponent implements OnInit {
  radiosecnd = true;
  exstpolicy = false;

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

  viewLifeQuoteResp: ViewLifeQuoteResp = {
    productcode: "",
    plancode: "",
    lifeQuoteCalcObj: this.lifeQuoteCalcResponseValues,
    apistatus: false,
    apiErrorDtls: this.errors,
  };

  myFormSolidasViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: "", disabled: true }),
    deathbenefitFormControl: new FormControl({ value: "", disabled: true }),
    currentcontrbnFormControl: new FormControl({ value: "", disabled: true }),
    newcontrbnFormControl: new FormControl({ value: "", disabled: true }),
    difference1FormControl: new FormControl({ value: "", disabled: true }),
    contribnFormControl: new FormControl({ value: "", disabled: true }),
    withcurrentcontrbnFormControl: new FormControl({
      value: "",
      disabled: true,
    }),
    withnewcontrbnFormControl: new FormControl({ value: "", disabled: true }),
    difference2FormControl: new FormControl({ value: "", disabled: true }),
    termFormControl: new FormControl({ value: "", disabled: true }),
    withcurrentcontrbn2FormControl: new FormControl({
      value: "",
      disabled: true,
    }),
    withnewcontrbn2FormControl: new FormControl({ value: "", disabled: true }),
    difference3FormControl: new FormControl({ value: "", disabled: true }),
    accumulationFormControl: new FormControl({ value: "", disabled: true }),
    genderFormControl: new FormControl({ value: "", disabled: true }),
    ageFormControl: new FormControl({ value: "", disabled: true }),
    deathFormControl: new FormControl({ value: "", disabled: true }),
    termcontFormControl: new FormControl({ value: "", disabled: true }),
    monthFormControl: new FormControl({ value: "", disabled: true }),
    loadingFormControl: new FormControl({ value: "", disabled: true }),
    revaluationFormControl: new FormControl({ value: "", disabled: true }),
  });
  constructor(
    private datePipe: DatePipe,
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit(): void {
    this.viewLifeQuoteResp = this.quoteservice.getLifeQuoteDetails()!;

    console.log(this.viewLifeQuoteResp);

    if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr != 0 &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr != 0 &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 0
    ) {
      this.exstpolicy = true;
      console.log(this.exstpolicy);
      let gender = "";
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Male) {
        gender = "Masculin";
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Female
      ) {
        gender = "Féminin";
      }

      const remaining: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears +
        " Ans " +
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingMonths +
        " Mois ";
      const loadingrate: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.loadingrate * 100 + " % ";
      const revaluationrate: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.revaluationrate * 100 + " % ";

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            currentcontrbnFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            newcontrbnFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.contrDifference) {
        this.myFormSolidasViewQuote.patchValue(
          {
            difference1FormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.contrDifference
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            withcurrentcontrbnFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthNewContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            withnewcontrbnFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthNewContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavDifference) {
        this.myFormSolidasViewQuote.patchValue(
          {
            difference2FormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavDifference
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            withcurrentcontrbn2FormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthNewContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            withnewcontrbn2FormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthNewContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationDifference) {
        this.myFormSolidasViewQuote.patchValue(
          {
            difference3FormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationDifference
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium) {
        this.myFormSolidasViewQuote.patchValue(
          {
            deathFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract) {
        this.myFormSolidasViewQuote.patchValue({
          termcontFormControl: this.datePipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
            "dd-MM-yyyy"
          ),
        });
      }

      this.myFormSolidasViewQuote.patchValue({
        productFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product,
        deathbenefitFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.plan,
        // currentcontrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr,
        // newcontrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr,
        // difference1FormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.contrDifference,
        // withcurrentcontrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr,
        // withnewcontrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthNewContr,
        // difference2FormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavDifference,
        // withcurrentcontrbn2FormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr,
        // withnewcontrbn2FormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthNewContr,
        // difference3FormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationDifference,
        genderFormControl: gender,
        ageFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.actualAge,
        // deathFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
        // termcontFormControl:this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
        monthFormControl: remaining,
        loadingFormControl: loadingrate,
        revaluationFormControl: revaluationrate,
      });
    } else if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr != 0 &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 0
    ) {
      this.exstpolicy = false;
      console.log(this.exstpolicy);
      let gender = "";
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Male) {
        gender = "Masculin";
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Female
      ) {
        gender = "Féminin";
      }
      const remaining: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears +
        " Ans " +
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingMonths +
        " Mois ";
      const loadingrate: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.loadingrate * 100 + " % ";
      const revaluationrate: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.revaluationrate * 100 + " % ";

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            contribnFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            termFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            accumulationFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium) {
        this.myFormSolidasViewQuote.patchValue(
          {
            deathFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium
                .toString()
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
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract) {
        this.myFormSolidasViewQuote.patchValue({
          termcontFormControl: this.datePipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
            "dd-MM-yyyy"
          ),
        });
      }

      this.myFormSolidasViewQuote.patchValue({
        productFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product,
        deathbenefitFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.plan,
        // contribnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr,
        // termFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr,
        // accumulationFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr,
        genderFormControl: gender,
        ageFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.actualAge,
        // deathFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
        // termcontFormControl:this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
        monthFormControl: remaining,
        loadingFormControl: loadingrate,
        revaluationFormControl: revaluationrate,
      });
    } else if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 1
    ) {
      this.exstpolicy = false;
      this.radiosecnd = false;

      console.log(this.exstpolicy);
      let gender = "";
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Male) {
        gender = "Masculin";
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Female
      ) {
        gender = "Féminin";
      }
      const remaining: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears +
        " Ans " +
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingMonths +
        " Mois ";
      const loadingrate: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.loadingrate * 100 + " % ";
      const revaluationrate: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.revaluationrate * 100 + " % ";

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitsContr) {
        this.myFormSolidasViewQuote.patchValue(
          {
            contribnFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitsContr
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav) {
        this.myFormSolidasViewQuote.patchValue(
          {
            termFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav
                .toString()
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

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium) {
        this.myFormSolidasViewQuote.patchValue(
          {
            deathFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium
                .toString()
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
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract) {
        this.myFormSolidasViewQuote.patchValue({
          termcontFormControl: this.datePipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
            "dd-MM-yyyy"
          ),
        });
      }

      this.myFormSolidasViewQuote.patchValue({
        productFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product,
        deathbenefitFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.plan,
        // termFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav,
        // contribnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitsContr,
        genderFormControl: gender,
        ageFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.actualAge,
        // deathFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
        // termcontFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
        monthFormControl: remaining,
        loadingFormControl: loadingrate,
        revaluationFormControl: revaluationrate,
      });
    }
  }
}
