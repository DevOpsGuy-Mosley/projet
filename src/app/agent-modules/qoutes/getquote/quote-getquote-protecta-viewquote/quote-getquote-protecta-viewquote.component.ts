import { LifeQuoteProtectaresp } from '&app/agent-modules/models/LifeQuoteCalcProtDS';
import { Gender } from '&app/agent-modules/models/commonDS';
import { LifequotecalcprotServiceService } from '&app/agent-modules/services/lifequotecalcprot-service.service';
import { CurrencyPipe } from '@angular/common';
import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';

@Component({
  selector: 'app-quote-getquote-protecta-viewquote',
  templateUrl: './quote-getquote-protecta-viewquote.component.html',
  styleUrls: ['./quote-getquote-protecta-viewquote.component.scss'],
})
export class QuoteGetquoteProtectaViewquoteComponent implements OnInit {
  @Output()
  inputChanged: EventEmitter<boolean> = new EventEmitter<boolean>();

  lifeQuoteProtectaresp: LifeQuoteProtectaresp;
  myFormProtectaViewQuote = this.formBuilder.group({
    productFormControl: new FormControl({ value: '', disabled: true }),
    genderFormControl: new FormControl({ value: '', disabled: true }),
    ageFormControl: new FormControl({ value: '', disabled: true }),
    premiumFormControl: new FormControl({ value: '', disabled: true }),
    capitalFormControl: new FormControl({ value: '', disabled: true }),
  });

  constructor(
    private formBuilder: FormBuilder,
    private lifequotecalcprotservice: LifequotecalcprotServiceService,
    private currencypipe: CurrencyPipe
  ) {}

  ngOnInit(): void {}

  onView() {
    setTimeout(async () => {
      this.lifeQuoteProtectaresp =
        await this.lifequotecalcprotservice.getProtSubDetails();
      let gender: string = '';
      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.genderType ==
        Gender.Male
      ) {
        gender = 'Masculin';
      } else if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.genderType ==
        Gender.Female
      ) {
        gender = 'Féminin';
      }

      let pdtcode: string = '';
      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.productcode ==
        11
      ) {
        pdtcode = 'AZ Assur Protecta';
      }

      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle
      ) {
        this.myFormProtectaViewQuote.patchValue(
          {
            premiumFormControl: this.currencypipe.transform(
              this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle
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

      if (
        this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj
          .capital_garanti
      ) {
        this.myFormProtectaViewQuote.patchValue(
          {
            capitalFormControl: this.currencypipe.transform(
              this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti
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

      this.myFormProtectaViewQuote.patchValue({
        productFormControl: pdtcode,
        genderFormControl: gender,
        ageFormControl:
          this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.age_act,
        // premiumFormControl:this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle,
        // capitalFormControl:this.lifeQuoteProtectaresp.lifeQuoteProtectaQouteCalcsobj.capital_garanti
      });
    }, 1);
  }
}
