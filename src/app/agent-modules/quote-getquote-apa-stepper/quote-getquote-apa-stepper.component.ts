import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { ApaQuoteCalcReq, ApaQuoteCalcResp, InputsAPA, SaveApaQuoteCalcValuesReq, SaveApaQuoteCalcValuesResp, TarificateurAPA } from '../models/NonLifeQuoteDs';

import { QuoteGetquoteApaSubscriptionComponent } from '../quote-getquote-apa-subscription/quote-getquote-apa-subscription.component';
import { QuoteGetquoteApaViewquoteComponent } from '../quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component';
import { NonlifequotecalcapaServiceService } from '../services/nonlifequotecalcapa-service.service';
import { MessageService} from 'primeng/api';
import { Router } from '@angular/router';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteGetquoteSuccesspopupComponent } from '../quote-getquote-successpopup/quote-getquote-successpopup.component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-quote-getquote-apa-stepper',
  templateUrl: './quote-getquote-apa-stepper.component.html',
  styleUrls: ['./quote-getquote-apa-stepper.component.scss'],
  providers: [MessageService]
})
export class QuoteGetquoteApaStepperComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteGetquoteApaSubscriptionComponent) childquoteGetquoteApaSubscription: QuoteGetquoteApaSubscriptionComponent;
  @ViewChild(QuoteGetquoteApaViewquoteComponent) childquoteGetquoteApaViewquote: QuoteGetquoteApaViewquoteComponent;

  subscpnstatus:boolean=false;

  quote:boolean=false;

  tarificateurAPA:TarificateurAPA={
    categorySP: '',
    classSP: '',
    deathCapital: 0,
    disabilityCapital: 0,
    medicalFees: 0,
    deathPremium: 0,
    permanentDisabilityPremium: 0,
    medicalExpensesPremium: 0,
    annualPremium: 0,
    accessoryCompany: 0,
    tax: 0,
    premiumPaid: 0,
    effectiveDate: '',
    endDate: '',
    cotationNumber: '',
    ageSouscripteur: ''
  }
  inputsAPA:InputsAPA={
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
    dateofBirth: ''
  }
  apaQuoteCalcReq:ApaQuoteCalcReq={
    customerEmail: '',
    agentEmail: '',
    inputsAPAObj: this.inputsAPA
  }
  saveApaQuoteCalcValuesReq:SaveApaQuoteCalcValuesReq={
    customerEmail: '',
    tarificateurAPAObj: this.tarificateurAPA,
    apaQuoteCalcReqObj: this.apaQuoteCalcReq
  }
  saveApaQuoteCalcValuesResp:SaveApaQuoteCalcValuesResp;
  apaQuoteCalcResp:ApaQuoteCalcResp;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: ''
  };

  constructor(private dialog: MatDialog,private nonlifeapaservice:NonlifequotecalcapaServiceService,private messageService: MessageService,private router:Router) { }

  ngOnInit(): void {


    if(sessionStorage.getItem('getquotecustomeremail') != null){
      console.log("1",sessionStorage.getItem('getquotecustomeremail'));
      this.quote=true;
          }
          else{
            console.log("2",sessionStorage.getItem('getquotecustomeremail'))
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
      this.childquoteGetquoteApaViewquote.onView();
      setTimeout(() => { this.myStepper.selectedIndex = 1; }, 1);
    }
  }


  SubmitSubscptn(){
    if (this.childquoteGetquoteApaSubscription) {
      this.childquoteGetquoteApaSubscription.onSubmit();
    }
  }

  async saveQuote(){

    this.agentDtls = JSON.parse(sessionStorage.getItem('agentdetails') || '');

    this.saveApaQuoteCalcValuesReq = this.nonlifeapaservice.getSaveQuote();

    this.apaQuoteCalcResp = this.nonlifeapaservice.getAPASubDetails();
    this.saveApaQuoteCalcValuesReq.tarificateurAPAObj = this.apaQuoteCalcResp;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.agentEmail = this.agentDtls.email;
    this.saveApaQuoteCalcValuesReq.customerEmail = sessionStorage.getItem('getquotecustomeremail') || '';
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.customerEmail = sessionStorage.getItem('getquotecustomeremail') || '';



    console.log("hi",JSON.stringify(this.saveApaQuoteCalcValuesReq));
    console.log("ReqApa",this.saveApaQuoteCalcValuesReq);

    (await this.nonlifeapaservice.NonLifeQuoteCalcApaSave(this.saveApaQuoteCalcValuesReq)).subscribe(async data => {
      this.saveApaQuoteCalcValuesResp=data;
      if(this.saveApaQuoteCalcValuesResp.apiStatus){
        sessionStorage.removeItem('email');
        this.dialog.open(QuoteGetquoteSuccesspopupComponent);
        // this.showTopCenter('success', 'Success', 'Quote Saved Successfully');
      }
    })

  }

  // showTopCenter(severity: string = 'info', summary: string, detail: string) {
  //   this.messageService.add({ key: 'tc', severity: 'success', summary: summary, detail: detail,life:3000 });
  //   this.router.navigate(['Quotes/ManageQuotes']);
  // }
  // clear() {
  //   this.messageService.clear();
  // }

}
