import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { Errors } from '../models/commonDS';
import { SaveAutoQuoteCalcValuesResp } from '../models/NonLifeQuoteDs';
import { QuoteGetquoteAutoSubscriptionComponent } from '../quote-getquote-auto-subscription/quote-getquote-auto-subscription.component';
import { QuoteGetquoteAutoViewquoteComponent } from '../quote-getquote-auto-viewquote/quote-getquote-auto-viewquote.component';

@Component({
  selector: 'app-quote-getquote-auto-stepper',
  templateUrl: './quote-getquote-auto-stepper.component.html',
  styleUrls: ['./quote-getquote-auto-stepper.component.scss']
})
export class QuoteGetquoteAutoStepperComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteGetquoteAutoSubscriptionComponent) childquoteGetquoteAutoSubscription: QuoteGetquoteAutoSubscriptionComponent;
  @ViewChild(QuoteGetquoteAutoViewquoteComponent) childQuoteGetquoteAutoViewquoteComponent: QuoteGetquoteAutoViewquoteComponent;

  subscpnstatus:boolean=false;
  errors:Errors={
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: ''
  }
  saveAutoQuoteCalcValuesResp: SaveAutoQuoteCalcValuesResp={
    quoteID: 0,
    apiStatus: false,
    apiErrorDtls:this.errors
  }
  
  constructor(private router:Router) { }

  ngOnInit(): void {
  }

  CheckSubscpnValidity(data: any) {
    this.subscpnstatus = data;
    console.log(data);

  }

  aftersubmit(data: any) {
    if (data == true) {
      this.childQuoteGetquoteAutoViewquoteComponent.onView();
      setTimeout(() => { this.myStepper.selectedIndex = 1; }, 1);
    }
  }
  SubmitSubscptn(){
    if (this.subscpnstatus==true) {
      this.childquoteGetquoteAutoSubscription.onSubmit();
    }
    else{

    }
  }
  SaveQuote(){
    this.childQuoteGetquoteAutoViewquoteComponent.saveQuote();
// this.saveAutoQuoteCalcValuesResp=this.childQuoteGetquoteAutoViewquoteComponent.saveQuote();

  }

}
