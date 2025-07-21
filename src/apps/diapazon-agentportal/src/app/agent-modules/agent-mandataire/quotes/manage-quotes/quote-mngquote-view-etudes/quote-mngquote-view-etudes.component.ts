import { FormateNumbeService } from "&app/@core/services/formte-number.service";
import { Errors, Gender } from "&app/agent-modules/models/commonDS";
import {
  QuoteReferenceValues,
  AZAssurProductQouteCalcs,
  LifeQuoteCalcinputs,
  LifeQuoteCalcResponseValues,
} from "&app/agent-modules/models/LifeQuoteCalcDS";
import { ViewLifeQuoteResp } from "&app/agent-modules/models/QuotesDS";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
import { DatePipe } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

@Component({
  selector: "app-quote-mngquote-view-etudes",
  templateUrl: "./quote-mngquote-view-etudes.component.html",
  styleUrls: ["./quote-mngquote-view-etudes.component.scss"],
  providers: [DatePipe],
})
export class QuoteMngquoteViewEtudesComponent implements OnInit {
  exstpolicy = false;
  radioselection = true;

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

  myFormEtudesViewQuote: FormGroup;

  constructor(
    private datePipe: DatePipe,
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    public formateNumbeService: FormateNumbeService,
  ) {}

  ngOnInit() {
    this.handleFormEtudesViewQuote();
    if (this.quoteservice.getLifeQuoteDetails()) {
      this.viewLifeQuoteResp =
        this.quoteservice.getLifeQuoteDetails() as ViewLifeQuoteResp;
    }

    if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr != 0 &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr != 0 &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 0
    ) {
      this.exstpolicy = true;

      let gender = "";
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Male) {
        gender = "Masculin";
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Female
      ) {
        gender = "Féminin";
      }

      let plan = "";
      if (this.viewLifeQuoteResp.plancode == "80") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          250000,
        )} par an sur 5 ans`;
      } else if (this.viewLifeQuoteResp.plancode == "81") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          250000,
        )} par an sur 7 ans`;
      } else if (this.viewLifeQuoteResp.plancode == "82") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          500000,
        )} par an sur 5 ans`;
      } else if (this.viewLifeQuoteResp.plancode == "83") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          500000,
        )} par an sur 7 ans`;
      }

      const remaining: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears +
        " Ans " +
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingMonths +
        " Mois ";

      const loading: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.loadingrate * 100 + "%";

      const revaluation: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.revaluationrate * 100 + "%";

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            currentcontrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            newcontrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.newContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.contrDifference) {
        this.myFormEtudesViewQuote.patchValue(
          {
            difference1FormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.contrDifference,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            withcurrentcontrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthNewContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            withnewcontrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthNewContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavDifference) {
        this.myFormEtudesViewQuote.patchValue(
          {
            difference2FormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavDifference,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            withcurrentcontrbn2FormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj
                  ?.accumulationWthCurntContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthNewContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            withnewcontrbn2FormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj
                  ?.accumulationWthNewContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationDifference) {
        this.myFormEtudesViewQuote.patchValue(
          {
            difference3FormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj
                  ?.accumulationDifference,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium) {
        this.myFormEtudesViewQuote.patchValue(
          {
            deathFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract) {
        this.myFormEtudesViewQuote.patchValue({
          termFormControl: this.datePipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
            "dd-MM-yyyy",
          ),
        });
      }

      this.myFormEtudesViewQuote.patchValue({
        productFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product,
        planFormControl: plan,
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
        ageFormControl:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.actualAge.toString(),
        // deathFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
        // termFormControl:new Date( this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract),
        monthFormControl: remaining,
        loadingFormControl: loading,
        revaluationFormControl: revaluation,
      });
    } else if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr != 0 &&
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 0
    ) {
      this.exstpolicy = false;

      let gender = "";
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Male) {
        gender = "Masculin";
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Female
      ) {
        gender = "Féminin";
      }

      let plan = "";
      if (this.viewLifeQuoteResp.plancode === "80") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          250000,
        )} par an sur 5 ans`;
      } else if (this.viewLifeQuoteResp.plancode === "81") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          250000,
        )} par an sur 7 ans`;
      } else if (this.viewLifeQuoteResp.plancode === "82") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          500000,
        )} par an sur 5 ans`;
      } else if (this.viewLifeQuoteResp.plancode === "83") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          500000,
        )} par an sur 7 ans`;
      }

      const remaining: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears +
        " Ans " +
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingMonths +
        " Mois ";

      const loading: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.loadingrate * 100 + "%";

      const revaluation: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.revaluationrate * 100 + "%";

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            contrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            termsavingsFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            totalcontrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj
                  ?.accumulationWthCurntContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium) {
        this.myFormEtudesViewQuote.patchValue(
          {
            deathFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
              ),
          },
          { emitEvent: false },
        );
      }
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract) {
        this.myFormEtudesViewQuote.patchValue({
          termFormControl: this.datePipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
            "dd-MM-yyyy",
          ),
        });
      }

      this.myFormEtudesViewQuote.patchValue({
        productFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product,
        planFormControl: plan,
        // contrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.curntContr,
        // termsavingsFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termSavWthCurntContr,
        // totalcontrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.accumulationWthCurntContr,
        genderFormControl: gender,
        ageFormControl:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.actualAge.toString(),
        // deathFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
        // termFormControl:new Date( this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract),
        monthFormControl: remaining,
        loadingFormControl: loading,
        revaluationFormControl: revaluation,
      });
    } else if (
      this.viewLifeQuoteResp?.lifeQuoteCalcObj?.subscriptionType == 1
    ) {
      this.exstpolicy = false;
      this.radioselection = false;
      let gender = "";
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Male) {
        gender = "Masculin";
      } else if (
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.gender == Gender.Female
      ) {
        gender = "Féminin";
      }

      let plan = "";
      if (this.viewLifeQuoteResp.plancode === "80") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          250000,
        )} par an sur 5 ans`;
      } else if (this.viewLifeQuoteResp.plancode === "81") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          250000,
        )} par an sur 7 ans`;
      } else if (this.viewLifeQuoteResp.plancode === "82") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          500000,
        )} par an sur 5 ans`;
      } else if (this.viewLifeQuoteResp.plancode === "83") {
        plan = `${this.formateNumbeService.handleFormateCurrentNumber(
          500000,
        )} par an sur 7 ans`;
      }

      const remaining: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingYears +
        " Ans " +
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.remainingMonths +
        " Mois ";

      const loading: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.loadingrate * 100 + "%";

      const revaluation: string =
        this.viewLifeQuoteResp?.lifeQuoteCalcObj?.revaluationrate * 100 + "%";

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitsContr) {
        this.myFormEtudesViewQuote.patchValue(
          {
            contrbnFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitsContr,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav) {
        this.myFormEtudesViewQuote.patchValue(
          {
            termsavingsFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav,
              ),
          },
          { emitEvent: false },
        );
      }

      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium) {
        this.myFormEtudesViewQuote.patchValue(
          {
            deathFormControl:
              this.formateNumbeService.handleFormateCurrentNumber(
                this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
              ),
          },
          { emitEvent: false },
        );
      }
      if (this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract) {
        this.myFormEtudesViewQuote.patchValue({
          termFormControl: this.datePipe.transform(
            this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract,
            "dd-MM-yyyy",
          ),
        });
      }

      this.myFormEtudesViewQuote.patchValue({
        productFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.product,
        planFormControl: plan,
        // contrbnFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitsContr,
        // termsavingsFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.benefitTermSav,
        genderFormControl: gender,
        ageFormControl:
          this.viewLifeQuoteResp?.lifeQuoteCalcObj?.actualAge.toString(),
        // deathFormControl: this.viewLifeQuoteResp?.lifeQuoteCalcObj?.annualdeathpremium,
        // termFormControl:new Date( this.viewLifeQuoteResp?.lifeQuoteCalcObj?.termofcontract),
        monthFormControl: remaining,
        loadingFormControl: loading,
        revaluationFormControl: revaluation,
      });
    }
  }

  handleFormEtudesViewQuote() {
    this.myFormEtudesViewQuote = this.formBuilder.group({
      productFormControl: new FormControl({ value: "", disabled: true }),
      planFormControl: new FormControl({ value: "", disabled: true }),
      currentcontrbnFormControl: new FormControl({ value: "", disabled: true }),
      newcontrbnFormControl: new FormControl({ value: "", disabled: true }),
      difference1FormControl: new FormControl({ value: "", disabled: true }),
      contrbnFormControl: new FormControl({ value: "", disabled: true }),
      withcurrentcontrbnFormControl: new FormControl({
        value: "",
        disabled: true,
      }),
      withnewcontrbnFormControl: new FormControl({ value: "", disabled: true }),
      difference2FormControl: new FormControl({ value: "", disabled: true }),
      termsavingsFormControl: new FormControl({ value: "", disabled: true }),
      withcurrentcontrbn2FormControl: new FormControl({
        value: "",
        disabled: true,
      }),

      withnewcontrbn2FormControl: new FormControl({
        value: "",
        disabled: true,
      }),
      difference3FormControl: new FormControl({ value: "", disabled: true }),
      totalcontrbnFormControl: new FormControl({ value: "", disabled: true }),
      genderFormControl: new FormControl({ value: "", disabled: true }),
      ageFormControl: new FormControl({ value: "", disabled: true }),
      deathFormControl: new FormControl({ value: "", disabled: true }),
      termFormControl: new FormControl({ value: "", disabled: true }),
      monthFormControl: new FormControl({ value: "", disabled: true }),
      loadingFormControl: new FormControl({ value: "", disabled: true }),
      revaluationFormControl: new FormControl({ value: "", disabled: true }),
    });
  }
}
