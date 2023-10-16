import {
  InputsAPA,
  ApaQuoteCalcReq,
  ApaQuoteCalcResp,
} from '&app/agent-modules/models/NonLifeQuoteDs';
import { NonlifequotecalcapaServiceService } from '&app/agent-modules/services/nonlifequotecalcapa-service.service';
import { CurrencyPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-quote-getquote-apa-viewquote',
  templateUrl: './quote-getquote-apa-viewquote.component.html',
  styleUrls: ['./quote-getquote-apa-viewquote.component.scss'],
})
export class QuoteGetquoteApaViewquoteComponent implements OnInit {
  inputsAPA: InputsAPA = {
    categorySP: 0,
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    email: '',
    effectiveDate: '',
    mainActivity: '',
    sportPratice: false,
    manualWork: false,
    historiqueCouverture: false,
    resiliationContrat: false,
    raisonresiliation: '',
    dateofBirth: '',
  };

  apaQuoteCalcReq: ApaQuoteCalcReq = {
    customerEmail: '',
    agentEmail: '',
    inputsAPAObj: this.inputsAPA,
  };

  apaQuoteCalcResp: ApaQuoteCalcResp;

  myFormAPAViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: '', disabled: true }),
    premiumFormControl: new FormControl({ value: '', disabled: true }),
    deathFormControl: new FormControl({ value: '', disabled: true }),
    disabilityFormControl: new FormControl({ value: '', disabled: true }),
    medicalFormControl: new FormControl({ value: '', disabled: true }),
    effdateFormControl: new FormControl({ value: '', disabled: true }),
    enddateFormControl: new FormControl({ value: '', disabled: true }),
  });

  constructor(
    private formBuilder: FormBuilder,
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  async ngOnInit(): Promise<void> {}
  async onView() {
    setTimeout(async () => {
      this.apaQuoteCalcResp = await this.nonlifeapaservice.getAPASubDetails();

      if (this.apaQuoteCalcResp.premiumPaid) {
        this.myFormAPAViewQuote.patchValue(
          {
            premiumFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.premiumPaid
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

      if (this.apaQuoteCalcResp.deathCapital) {
        this.myFormAPAViewQuote.patchValue(
          {
            deathFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.deathCapital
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

      if (this.apaQuoteCalcResp.disabilityCapital) {
        this.myFormAPAViewQuote.patchValue(
          {
            disabilityFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.disabilityCapital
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

      if (this.apaQuoteCalcResp.medicalFees) {
        this.myFormAPAViewQuote.patchValue(
          {
            medicalFormControl: this.currencypipe.transform(
              this.apaQuoteCalcResp.medicalFees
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

      this.myFormAPAViewQuote.patchValue({
        productFormControl: 'AZ APA',
        effdateFormControl: this.apaQuoteCalcResp.effectiveDate,
        enddateFormControl: this.apaQuoteCalcResp.endDate,
      });
    }, 1);
  }
}
