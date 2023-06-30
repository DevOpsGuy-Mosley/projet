import { Component, OnInit, ViewChild } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { Errors } from '../models/commonDS';
import { SaveLifeQuoteValuesResp } from '../models/LifeQuoteCalcDS';
import { LifeQuoteProtectaQouteCalcs, LifeQuoteProtectaresp, LifeQuoteProtectarespReq, QuoteReferenceValues, SaveProtectaQuoteValuesReq } from '../models/LifeQuoteCalcProtDS';
import { QuoteGetquoteProtectaSubscriptionComponent } from '../quote-getquote-protecta-subscription/quote-getquote-protecta-subscription.component';
import { QuoteGetquoteProtectaViewquoteComponent } from '../quote-getquote-protecta-viewquote/quote-getquote-protecta-viewquote.component';
import { QuoteGetquoteSuccesspopupComponent } from '../quote-getquote-successpopup/quote-getquote-successpopup.component';
import { LifequotecalcprotServiceService } from '../services/lifequotecalcprot-service.service';




@Component({
  selector: 'app-quote-getquote-protecta-stepper',
  templateUrl: './quote-getquote-protecta-stepper.component.html',
  styleUrls: ['./quote-getquote-protecta-stepper.component.scss'],
  providers: [MessageService]
  
})
export class QuoteGetquoteProtectaStepperComponent implements OnInit {
 
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteGetquoteProtectaSubscriptionComponent) childquoteGetquoteProtectaSubscription: QuoteGetquoteProtectaSubscriptionComponent;
  @ViewChild(QuoteGetquoteProtectaViewquoteComponent) childquoteGetquoteProtectaViewquote: QuoteGetquoteProtectaViewquoteComponent;


  saveLifeQuoteValuesResp:SaveLifeQuoteValuesResp;
  quote:boolean=false;
  quoteReferenceValues:QuoteReferenceValues={
    autoKey: 0,
    productName: '',
    nUM_PROD: 0,
    planName: '',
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
    renteFuneral: 0
  };
  lifeQuoteProtectaQouteCalcs:LifeQuoteProtectaQouteCalcs={
    genderType:0,
    productcode: 0,
    planCode: 0,
    subscriptionType: 0,
    date_simulation: '',
    age_ret: 0,
    age_act: 0,
    date_naissance: '',
    capital_garanti: 0,
    duree_en_annee: 0,
    prime_annuelle: 0,
    tX_GEST: 0,
    quoteReferenceValuesObj:this.quoteReferenceValues
  };
  
  lifeQuoteProtectarespReq:LifeQuoteProtectarespReq={
    agentId: 0,
    genderType:0,
    capital_garanti: 0,
    dob: ''
  };
  errors:Errors={
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: ''
  };
  lifeQuoteProtectaresp:LifeQuoteProtectaresp={
    apiStatus: false,
    lifeQuoteProtectaQouteCalcsobj:this.lifeQuoteProtectaQouteCalcs,
    lifeQuoteProtectarespReqObj:this.lifeQuoteProtectarespReq,
    apiErrorDtls:this.errors
  };
  saveProtectaQuoteValuesReq:SaveProtectaQuoteValuesReq={
    customerEmail: '',
    lifeQuoteProtectarespObj:this.lifeQuoteProtectaresp

  }
  subscpnstatus:boolean=false;
  constructor(private dialog: MatDialog,private lifequotecalcprotservice:LifequotecalcprotServiceService,private messageService:MessageService,private router:Router) { }

  ngOnInit(): void {
    if(sessionStorage.getItem('getquotecustomeremail') != null){
      this.quote=true;
          }
          else{
            this.quote=false;
          }
  }
  async  ngOnDestroy()
  {
  sessionStorage.removeItem('getquotecustomeremail');
  console.log("destroy");
  } 

  
  CheckSubscpnValidity(data: any) {
    this.subscpnstatus = data;

  }
  aftersubmit(data: any) {
    if (data == true) {
      this.childquoteGetquoteProtectaViewquote.onView();
      setTimeout(() => { this.myStepper.selectedIndex = 1; }, 1);
    }
  }


  SubmitSubscptn(){
    if (this.childquoteGetquoteProtectaSubscription) {
      this.childquoteGetquoteProtectaSubscription.onSubmit();
    }
  }
  async SaveQuote(){
    this.lifeQuoteProtectaresp = await this.lifequotecalcprotservice.getProtSubDetails();
    this.saveProtectaQuoteValuesReq.lifeQuoteProtectarespObj=this.lifeQuoteProtectaresp;
    this.saveProtectaQuoteValuesReq.customerEmail=sessionStorage.getItem('getquotecustomeremail') || '';
    console.log(this.saveProtectaQuoteValuesReq);
    (await this.lifequotecalcprotservice.LifeQuoteCalcProtSave(this.saveProtectaQuoteValuesReq)).subscribe(async data => {
      this.saveLifeQuoteValuesResp=data;
      if(this.saveLifeQuoteValuesResp.apiStatus){
        sessionStorage.removeItem('email');
        console.log(this.saveLifeQuoteValuesResp);
        this.dialog.open(QuoteGetquoteSuccesspopupComponent); 
        // this.showTopCenter('success','Success','Quote Saved Successfully');
      }
    });
    
  }

  // showTopCenter(severity: string = 'info', summary: string, detail: string) {
  //   this.messageService.add({ key: 'tc', severity: 'success', summary: summary, detail: detail,life:3000 });
  //   this.router.navigate(['Quotes/ManageQuotes']);
  // }
  // clear() {
  //   this.messageService.clear();
  // }

}
