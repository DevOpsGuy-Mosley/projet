import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { LifeQuoteCalcResponseValues } from '&app/agent-modules/models/LifeQuoteCalcDS';
import { Gender } from '&app/agent-modules/models/commonDS';
import { LifequotecalcServiceService } from '&app/agent-modules/services/lifequotecalc-service.service';

@Component({
  selector: 'app-quote-getquote-solidas-viewquote',
  templateUrl: './quote-getquote-solidas-viewquote.component.html',
  styleUrls: ['./quote-getquote-solidas-viewquote.component.scss'],
  providers: [DatePipe],
})
export class QuoteGetquoteSolidasViewquoteComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();
  radiosecnd: boolean = true;
  exstpolicy: boolean = false;
  lifeQuoteCalcResponseValues: LifeQuoteCalcResponseValues;

  myFormSolidasViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: '', disabled: true }),
    deathbenefitFormControl: new FormControl({ value: '', disabled: true }),
    currentcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    newcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    difference1FormControl: new FormControl({ value: '', disabled: true }),
    contribnFormControl: new FormControl({ value: '', disabled: true }),
    withcurrentcontrbnFormControl: new FormControl({
      value: '',
      disabled: true,
    }),
    withnewcontrbnFormControl: new FormControl({ value: '', disabled: true }),
    difference2FormControl: new FormControl({ value: '', disabled: true }),
    termFormControl: new FormControl({ value: '', disabled: true }),
    withcurrentcontrbn2FormControl: new FormControl({
      value: '',
      disabled: true,
    }),
    withnewcontrbn2FormControl: new FormControl({ value: '', disabled: true }),
    difference3FormControl: new FormControl({ value: '', disabled: true }),
    accumulationFormControl: new FormControl({ value: '', disabled: true }),
    genderFormControl: new FormControl({ value: '', disabled: true }),
    ageFormControl: new FormControl({ value: '', disabled: true }),
    deathFormControl: new FormControl({ value: '', disabled: true }),
    termcontFormControl: new FormControl({ value: '', disabled: true }),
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
        await this.lifequotecalcservice.getSolidasSubDetails();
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

        let remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          'Ans ' +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          'Mois ';
        let loadingrate: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + ' % ';
        let revaluationrate: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + ' % ';

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue(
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
          this.myFormSolidasViewQuote.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              'dd-MM-yyyy'
            ),
          });
        }

        this.myFormSolidasViewQuote.patchValue({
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
        let gender: string = '';
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = 'Masculin';
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = 'Féminin';
        }
        let remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          ' Ans ' +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          ' Mois ';
        let loadingrate: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + ' % ';
        let revaluationrate: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + ' % ';

        if (this.lifeQuoteCalcResponseValues.curntContr) {
          this.myFormSolidasViewQuote.patchValue(
            {
              contribnFormControl: this.currencypipe.transform(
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
          this.myFormSolidasViewQuote.patchValue(
            {
              termFormControl: this.currencypipe.transform(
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
          this.myFormSolidasViewQuote.patchValue(
            {
              accumulationFormControl: this.currencypipe.transform(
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
          this.myFormSolidasViewQuote.patchValue(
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

        if (this.lifeQuoteCalcResponseValues.plan) {
          this.myFormSolidasViewQuote.patchValue(
            {
              deathbenefitFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.plan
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
          this.myFormSolidasViewQuote.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              'dd-MM-yyyy'
            ),
          });
        }

        this.myFormSolidasViewQuote.patchValue({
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
        let gender: string = '';
        if (this.lifeQuoteCalcResponseValues.gender == Gender.Male) {
          gender = 'Masculin';
        } else if (this.lifeQuoteCalcResponseValues.gender == Gender.Female) {
          gender = 'Féminin';
        }
        let remaining: string =
          this.lifeQuoteCalcResponseValues.remainingYears +
          ' Ans ' +
          this.lifeQuoteCalcResponseValues.remainingMonths +
          ' Mois ';
        let loadingrate: string =
          this.lifeQuoteCalcResponseValues.loadingrate * 100 + ' % ';
        let revaluationrate: string =
          this.lifeQuoteCalcResponseValues.revaluationrate * 100 + ' % ';

        if (this.lifeQuoteCalcResponseValues.benefitTermSav) {
          this.myFormSolidasViewQuote.patchValue(
            {
              termFormControl: this.currencypipe.transform(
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

        if (this.lifeQuoteCalcResponseValues.benefitsContr) {
          this.myFormSolidasViewQuote.patchValue(
            {
              contribnFormControl: this.currencypipe.transform(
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

        if (this.lifeQuoteCalcResponseValues.annualdeathpremium) {
          this.myFormSolidasViewQuote.patchValue(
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

        if (this.lifeQuoteCalcResponseValues.plan) {
          this.myFormSolidasViewQuote.patchValue(
            {
              deathbenefitFormControl: this.currencypipe.transform(
                this.lifeQuoteCalcResponseValues.plan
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
          this.myFormSolidasViewQuote.patchValue({
            termcontFormControl: this.datePipe.transform(
              this.lifeQuoteCalcResponseValues.termofcontract,
              'dd-MM-yyyy'
            ),
          });
        }

        this.myFormSolidasViewQuote.patchValue({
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
}
