import { Component, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';

import { QuoteGetquoteApaSubscriptionComponent } from '../quote-getquote-apa-subscription/quote-getquote-apa-subscription.component';
import { QuoteGetquoteApaViewquoteComponent } from '../quote-getquote-apa-viewquote/quote-getquote-apa-viewquote.component';
import { MessageService } from 'primeng/api';
import { MatDialog } from '@angular/material/dialog';
import {
  TarificateurAPA,
  InputsAPA,
  ApaQuoteCalcReq,
  SaveApaQuoteCalcValuesReq,
  SaveApaQuoteCalcValuesResp,
  ApaQuoteCalcResp,
} from '&app/agent-modules/models/NonLifeQuoteDs';
import { NonlifequotecalcapaServiceService } from '&app/agent-modules/services/nonlifequotecalcapa-service.service';
import { QuoteGetquoteSuccesspopupComponent } from '../quote-getquote-successpopup/quote-getquote-successpopup.component';
import { CustomerInfos, CustomerShareService, UserModule } from '&app/@shares';
import { CookieService } from 'ngx-cookie-service';
import { QuoteCreatingConditionsDialogComponent } from '../quote-creating-conditions-dialog/quote-creating-conditions-dialog.component';
import { UserService } from '&app/@core/services/user-service';

@Component({
  selector: 'app-quote-getquote-apa-stepper',
  templateUrl: './quote-getquote-apa-stepper.component.html',
  styleUrls: ['./quote-getquote-apa-stepper.component.scss'],
  providers: [MessageService],
})
export class QuoteGetquoteApaStepperComponent implements OnInit,OnDestroy {
  @ViewChild('stepper') myStepper: MatStepper;

  @ViewChild(QuoteGetquoteApaSubscriptionComponent)
  childquoteGetquoteApaSubscription: QuoteGetquoteApaSubscriptionComponent;

  @ViewChild(QuoteGetquoteApaViewquoteComponent)
  childquoteGetquoteApaViewquote: QuoteGetquoteApaViewquoteComponent;

  subscpnstatus: boolean = false;
  quote: boolean = false;
  isSubmitedLoading:boolean = false

  tarificateurAPA: TarificateurAPA = {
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
    ageSouscripteur: '',
  };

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

  saveApaQuoteCalcValuesReq: SaveApaQuoteCalcValuesReq = {
    customerEmail: '',
    tarificateurAPAObj: this.tarificateurAPA,
    apaQuoteCalcReqObj: this.apaQuoteCalcReq,
  };
  
  saveApaQuoteCalcValuesResp: SaveApaQuoteCalcValuesResp;
  apaQuoteCalcResp: ApaQuoteCalcResp;

  agentDtls:UserModule;

  customer:CustomerInfos;
  
  constructor(
    private dialog: MatDialog,
    private nonlifeapaservice: NonlifequotecalcapaServiceService,
    private userService: UserService,
    private customerShareService: CustomerShareService,
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos()
    this.getCustomerSubscript()
    this.onQuoteCreating()
  }

  getCustomerSubscript(){
    this.customerShareService.getCustomer().subscribe(currentCustomer=>{
      this.customer = currentCustomer
    })
  }

  onQuoteCreating (){
    if(this.customer.emailID ===''){
     this.dialog.open(QuoteCreatingConditionsDialogComponent,{ disableClose: true })
    }
  }

  CheckSubscpnValidity(data: any) {
    this.subscpnstatus = data;
  }

  aftersubmit(data: any) {
    if (data) {
      this.childquoteGetquoteApaViewquote.onView();
      setTimeout(() => {
        this.myStepper.selectedIndex = 1;
      }, 1);
    }
  }

  SubmitSubscptn() {
    if (this.childquoteGetquoteApaSubscription) {
      this.childquoteGetquoteApaSubscription.onSubmit();
    }
  }

  async saveQuote() {
    this.isSubmitedLoading = true
    this.saveApaQuoteCalcValuesReq = this.nonlifeapaservice.getSaveQuote();
    this.apaQuoteCalcResp = this.nonlifeapaservice.getAPASubDetails();
    this.saveApaQuoteCalcValuesReq.tarificateurAPAObj = this.apaQuoteCalcResp;
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.agentEmail =
      this.agentDtls.nameid;

    this.saveApaQuoteCalcValuesReq.customerEmail = this.customer.emailID || '';
    this.saveApaQuoteCalcValuesReq.apaQuoteCalcReqObj.customerEmail = this.customer.emailID || '';
    (
      await this.nonlifeapaservice.NonLifeQuoteCalcApaSave(
        this.saveApaQuoteCalcValuesReq
      )
    ).subscribe(async (data) => {
      this.saveApaQuoteCalcValuesResp = data;
      if (this.saveApaQuoteCalcValuesResp.apiStatus) {
        this.customerShareService.setCustomer({
          emailID: '',
          firstName: '',
          lastName: '',
          phoneNumber: '',
          dateofBirth:''
        });
        this.isSubmitedLoading = false
        this.dialog.open(QuoteGetquoteSuccesspopupComponent);
      }
    });
  }

  ngOnDestroy() {
    this.customerShareService.setCustomer({
      emailID: '',
      firstName: '',
      lastName: '',
      phoneNumber: '',
      dateofBirth:''
    })
  }
}
