import { LifeQuoteCalcResponseValues } from "&app/agent-modules/models/LifeQuoteCalcDS";
import { Gender } from "&app/agent-modules/models/commonDS";
import { LifequotecalcServiceService } from "&app/agent-modules/services/lifequotecalc-service.service";
import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, EventEmitter, Output } from "@angular/core";
import { FormBuilder, FormControl } from "@angular/forms";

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
  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues;
  radioselection = true;

  myFormRetraiteViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: "", disabled: true }),
    currentcontrbnFormControl: new FormControl({ value: "", disabled: true }),
    newcontrbnFormControl: new FormControl({ value: "", disabled: true }),
    difference1FormControl: new FormControl({ value: "", disabled: true }),
    withcurrentcontrbnFormControl: new FormControl({
      value: "",
      disabled: true,
    }),
    withnewcontrbnFormControl: new FormControl({ value: "", disabled: true }),
    difference2FormControl: new FormControl({ value: "", disabled: true }),
    withcurrentcontrbn2FormControl: new FormControl({
      value: "",
      disabled: true,
    }),
    withnewcontrbn2FormControl: new FormControl({ value: "", disabled: true }),
    difference3FormControl: new FormControl({ value: "", disabled: true }),
    genderFormControl: new FormControl({ value: "", disabled: true }),
    ageFormControl: new FormControl({ value: "", disabled: true }),
    termFormControl: new FormControl({ value: "", disabled: true }),
    monthFormControl: new FormControl({ value: "", disabled: true }),
    loadingFormControl: new FormControl({ value: "", disabled: true }),
    revaluationFormControl: new FormControl({ value: "", disabled: true }),
    contribnFormControl: new FormControl({ value: "", disabled: true }),
    termcontFormControl: new FormControl({ value: "", disabled: true }),
    accumulationFormControl: new FormControl({ value: "", disabled: true }),
  });

  constructor(
    private datePipe: DatePipe,
    private formBuilder: FormBuilder,
    private lifequotecalcservice: LifequotecalcServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  async onView() {
    setTimeout(async () => {
      this.lifeQuoteCalcResponseValues =
        await this.lifequotecalcservice.getRetraiteSubDetails()!;
      console.log(this.lifeQuoteCalcResponseValues);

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
          this.myFormRetraiteViewQuote.patchValue(
            {
              currentcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.curntContr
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

        if (this.lifeQuoteCalcResponseValues.newContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              newcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.newContr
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

        if (this.lifeQuoteCalcResponseValues.contrDifference) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              difference1FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.contrDifference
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

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              withcurrentcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthCurntContr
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

        if (this.lifeQuoteCalcResponseValues.termSavWthNewContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              withnewcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthNewContr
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

        if (this.lifeQuoteCalcResponseValues.termSavDifference) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              difference2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavDifference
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

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              withcurrentcontrbn2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthCurntContr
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

        if (this.lifeQuoteCalcResponseValues.accumulationWthNewContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              withnewcontrbn2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthNewContr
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

        if (this.lifeQuoteCalcResponseValues.accumulationDifference) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              difference3FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationDifference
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

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.myFormRetraiteViewQuote.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy"
            ),
          });
        }

        this.myFormRetraiteViewQuote.patchValue({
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
          this.myFormRetraiteViewQuote.patchValue(
            {
              contribnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.curntContr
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

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              termFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthCurntContr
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

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              accumulationFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthCurntContr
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
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.myFormRetraiteViewQuote.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy"
            ),
          });
        }

        this.myFormRetraiteViewQuote.patchValue({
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
          this.myFormRetraiteViewQuote.patchValue(
            {
              contribnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.benefitsContr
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

        if (this.lifeQuoteCalcResponseValues.benefitTermSav) {
          this.myFormRetraiteViewQuote.patchValue(
            {
              termFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.benefitTermSav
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
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.myFormRetraiteViewQuote.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              "dd-MM-yyyy"
            ),
          });
        }

        this.myFormRetraiteViewQuote.patchValue({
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
}
