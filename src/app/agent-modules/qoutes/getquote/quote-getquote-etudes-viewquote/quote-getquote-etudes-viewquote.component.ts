import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

import { DatePipe } from '@angular/common';
import {
  LifeQuoteCalcinputs,
  LifeQuoteCalcRequest,
  LifeQuoteCalcResponseValues,
} from '&app/agent-modules/models/LifeQuoteCalcDS';
import { Gender } from '&app/agent-modules/models/commonDS';
import { LifequotecalcServiceService } from '&app/agent-modules/services/lifequotecalc-service.service';

@Component({
  selector: 'app-quote-getquote-etudes-viewquote',
  templateUrl: './quote-getquote-etudes-viewquote.component.html',
  styleUrls: ['./quote-getquote-etudes-viewquote.component.scss'],
  providers: [DatePipe],
})
export class QuoteGetquoteEtudesViewquoteComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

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
    dOB: '',
    retirementAge: 0,
    contributionStartDate: '',
  };

  lifeQuoteCalcRequest: LifeQuoteCalcRequest = {
    agentId: 0,
    lifeQuoteCalcinputsobj: this.lifeQuoteCalcinputsobj,
  };

  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues;
  exstpolicy: boolean = false;
  radioselection: boolean = true;

  myFormEtudesViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: '', disabled: true }),
    planFormControl: new FormControl({ value: '', disabled: true }),
    currentcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    newcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    difference1FormControl: new FormControl({ value: '', disabled: true }),
    contrbnFormControl: new FormControl({ value: '', disabled: true }),
    withcurrentcontrbnFormControl: new FormControl({
      value: '',
      disabled: true,
    }),
    withnewcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    difference2FormControl: new FormControl({ value: '', disabled: true }),
    termsavingsFormControl: new FormControl({ value: '', disabled: true }),
    withcurrentcontrbn2FormControl: new FormControl({
      value: '',
      disabled: true,
    }),
    withnewcontrbn2FormControl: new FormControl({ value: '', disabled: true }),
    difference3FormControl: new FormControl({ value: '', disabled: true }),
    totalcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    genderFormControl: new FormControl({ value: '', disabled: true }),
    ageFormControl: new FormControl({ value: '', disabled: true }),
    deathFormControl: new FormControl({ value: '', disabled: true }),
    termFormControl: new FormControl({ value: '', disabled: true }),
    monthFormControl: new FormControl({ value: '', disabled: true }),
    loadingFormControl: new FormControl({ value: '', disabled: true }),
    revaluationFormControl: new FormControl({ value: '', disabled: true }),
  });

  constructor(
    private datePipe: DatePipe,
    private formBuilder: FormBuilder,
    private lifequotecalcservice: LifequotecalcServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  async ngOnInit(): Promise<void> {}

  async onView() {
    setTimeout(async () => {
      this.lifeQuoteCalcResponseValues =
        await this.lifequotecalcservice.getEtudesSubDetails();

      if (
        this.lifeQuoteCalcResponseValues.curntContr != 0 &&
        this.lifeQuoteCalcResponseValues.newContr != 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType == 0
      ) {
        this.exstpolicy = true;

        let gender: string = '';
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = 'Masculin';
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = 'Féminin';
        }

        let plan: string = '';
        if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 80
        ) {
          plan = '250 000 F par an sur 5 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 81
        ) {
          plan = '250 000 F par an sur 7 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 82
        ) {
          plan = '500 000 F par an sur 5 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 83
        ) {
          plan = '500 000 F par an sur 7 ans';
        }

        let remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          ' Ans ' +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          ' Mois ';

        let loading: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + '%';

        let revaluation: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + '%';

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              currentcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.curntContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.newContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              newcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.newContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.contrDifference) {
          this.myFormEtudesViewQuote.patchValue(
            {
              difference1FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.contrDifference
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              withcurrentcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthCurntContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavWthNewContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              withnewcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthNewContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavDifference) {
          this.myFormEtudesViewQuote.patchValue(
            {
              difference2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavDifference
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              withcurrentcontrbn2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthCurntContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationWthNewContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              withnewcontrbn2FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthNewContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationDifference) {
          this.myFormEtudesViewQuote.patchValue(
            {
              difference3FormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationDifference
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.myFormEtudesViewQuote.patchValue(
            {
              deathFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.annualdeathpremium
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.myFormEtudesViewQuote.patchValue({
            termFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              'dd-MM-yyyy'
            ),
          });
        }

        this.myFormEtudesViewQuote.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          planFormControl: plan,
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
          // deathFormControl: this.lifeQuoteCalcResponseValues.annualdeathpremium,
          //  termFormControl: new Date(this.lifeQuoteCalcResponseValues.termofcontract),

          monthFormControl: remaining,
          loadingFormControl: loading,
          revaluationFormControl: revaluation,
        });
      } else if (
        this.lifeQuoteCalcResponseValues.curntContr != 0 &&
        this.lifeQuoteCalcResponseValues.subscriptionType == 0
      ) {
        this.exstpolicy = false;

        let gender: string = '';
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = 'Masculin';
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = 'Féminin';
        }

        let plan: string = '';
        if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 80
        ) {
          plan = '250 000 F par an sur 5 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 81
        ) {
          plan = '250 000 F par an sur 7 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 82
        ) {
          plan = '500 000 F par an sur 5 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 83
        ) {
          plan = '500 000 F par an sur 7 ans';
        }

        let remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          ' Ans ' +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          ' Mois ';

        let loading: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + '%';

        let revaluation: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + '%';

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              contrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.curntContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.termSavWthCurntContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              termsavingsFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.termSavWthCurntContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.accumulationWthCurntContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              totalcontrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.accumulationWthCurntContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.myFormEtudesViewQuote.patchValue(
            {
              deathFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.annualdeathpremium
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.myFormEtudesViewQuote.patchValue({
            termFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              'dd-MM-yyyy'
            ),
          });
        }

        this.myFormEtudesViewQuote.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          planFormControl: plan,
          // contrbnFormControl: this.lifeQuoteCalcResponseValues.curntContr,
          // termsavingsFormControl: this.lifeQuoteCalcResponseValues.termSavWthCurntContr,
          // totalcontrbnFormControl: this.lifeQuoteCalcResponseValues.accumulationWthCurntContr,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          // deathFormControl: this.lifeQuoteCalcResponseValues.annualdeathpremium,
          // termFormControl: new Date(this.lifeQuoteCalcResponseValues.termofcontract),
          monthFormControl: remaining,
          loadingFormControl: loading,
          revaluationFormControl: revaluation,
        });
      } else if (this.lifeQuoteCalcResponseValues.subscriptionType == 1) {
        this.exstpolicy = false;
        this.radioselection = false;
        let gender: string = '';
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = 'Masculin';
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = 'Féminin';
        }

        let plan: string = '';
        if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 80
        ) {
          plan = '250 000 F par an sur 5 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 81
        ) {
          plan = '250 000 F par an sur 7 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 82
        ) {
          plan = '500 000 F par an sur 5 ans';
        } else if (
          this.lifeQuoteCalcResponseValues.lifeQuoteCalcinputsObj.plancode == 83
        ) {
          plan = '500 000 F par an sur 7 ans';
        }

        let remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          ' Ans ' +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          ' Mois ';

        let loading: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + '%';

        let revaluation: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + '%';

        if (this.lifeQuoteCalcResponseValues.benefitsContr) {
          this.myFormEtudesViewQuote.patchValue(
            {
              contrbnFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.benefitsContr
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.benefitTermSav) {
          this.myFormEtudesViewQuote.patchValue(
            {
              termsavingsFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.benefitTermSav
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.myFormEtudesViewQuote.patchValue(
            {
              deathFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.annualdeathpremium
                  .toString()
                  .replace(/\D/g, '')
                  .replace(/^ +/, ''),
                'CAD',
                '',
                '1.0-0',
                'fr'
              ),
            },
            { emitEvent: false }
          );
        }
        if (this.lifeQuoteCalcResponseValues.termofcontract) {
          this.myFormEtudesViewQuote.patchValue({
            termFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              'dd-MM-yyyy'
            ),
          });
        }

        this.myFormEtudesViewQuote.patchValue({
          productFormControl: this.lifeQuoteCalcResponseValues.product,
          planFormControl: plan,
          // contrbnFormControl: this.lifeQuoteCalcResponseValues.benefitsContr,
          // termsavingsFormControl: this.lifeQuoteCalcResponseValues.benefitTermSav,
          genderFormControl: gender,
          ageFormControl: this.lifeQuoteCalcResponseValues.actualAge,
          // deathFormControl: this.lifeQuoteCalcResponseValues.annualdeathpremium,
          // termFormControl: new Date(this.lifeQuoteCalcResponseValues.termofcontract),
          monthFormControl: remaining,
          loadingFormControl: loading,
          revaluationFormControl: revaluation,
        });
      }
    }, 1);
  }
}
