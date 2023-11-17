import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuyAgentinfoComponent } from '../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component';
import { QuoteMngquoteBuyApaAgentinfoComponent } from '../quote-mngquote-buy-apa-agentinfo/quote-mngquote-buy-apa-agentinfo.component';
import { QuoteMngquoteBuyBenfdtlsComponent } from '../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component';
import { QuoteMngquoteBuyContinfoComponent } from '../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component';
import { QuoteMngquoteBuyMedicdtlsComponent } from '../quote-mngquote-buy-medicdtls/quote-mngquote-buy-medicdtls.component';
import { QuoteMngquoteBuyPaysummaryLifeComponent } from '../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component';
import { QuoteMngquoteBuyPaysummaryComponent } from '../quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component';
import { QuoteMngquoteBuyPrsnlinfoComponent } from '../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component';
import { QuoteMngquoteBuySummaryComponent } from '../quote-mngquote-buy-summary/quote-mngquote-buy-summary.component';
import { CustomerResp, CustomerDS } from '&app/agent-modules/models/CustomerDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buystpr',
  templateUrl: './quote-mngquote-buystpr.component.html',
  styleUrls: ['./quote-mngquote-buystpr.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyContinfoComponent)
  childQuoteMngquoteBuyContinfo: QuoteMngquoteBuyContinfoComponent;
  @ViewChild(QuoteMngquoteBuyMedicdtlsComponent)
  childQuoteMngquoteBuyMedicdtls: QuoteMngquoteBuyMedicdtlsComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuySummaryComponent)
  childQuoteMngquoteBuySummary: QuoteMngquoteBuySummaryComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryLifeComponent)
  childQuoteMngquoteBuyPaysummaryLife: QuoteMngquoteBuyPaysummaryLifeComponent;
  selectedIndex = 0;
  agentinfo: boolean = false;
  checkaccpt: boolean = false;

  customerResp: CustomerResp;
  customerDS: CustomerDS;

  quoteManagerSteperForms: FormGroup;

  agentDtls: RepresentativeAgentDto = {
    id: 0,
    codedp: '',
    nameagent: '',
    phone: '',
    email: '',
    typeAgent: '',
    active: false,
    nomPS: '',
    codeAgency: '',
  };
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  lifeSubscriptionRequest: LifeSubscriptionRequest = {
    subscriberEmail: '',
    planCode: 0,
    bankCode: '',
    bankBranchCode: '',
    accountNumber: '',
    monthlyContribution: 0,
    annualDeathPremium: 0,
    guaranteedCapital: 0,
    periodicity: '',
    durationOfContribution: 0,
    retirementAge: 0,
    insureds: [],
    beneficiaries: [],
    payment: this.payment,
    representativeAgentCode: '',
  };

  file: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.file,
    sign: '',
  };
  getPolicyContractnoLifeReq: GetPolicyContractnoLifeReq = {
    customerEmail: '',
    productCode: '',
    buypolicyDocuments: this.buypolicyDocuments,
    subscriptionProductType: 0,
    lifeSubscriptionRequest: this.lifeSubscriptionRequest,
    quoteid: '',
  };
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;
  cancervalue: boolean = false;
  cancerheartvalue: boolean = false;

  constructor(
    private router: Router,
    private fb: FormBuilder,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private messageService: MessageService
  ) {
    this.handleQuoteEtudeForms()
  }

  ngOnInit(): void {}

  ngOndestroy() {
    sessionStorage.removeItem('arbenificiarylife');
    sessionStorage.removeItem('buysolidas');
    sessionStorage.removeItem('setornot');
  }

  showTopCenter(severity: string = 'info', summary: string, detail: string) {
    this.messageService.add({
      key: 'tc',
      severity: 'success',
      summary: summary,
      detail: detail,
      life: 3000,
    });
  }

  stepperIndexChange(event: any) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
    console.log(event);
  }
  Checkaccept(event: any) {
    this.checkaccpt = event;
  }

  CancerValueChange(event: any) {
    this.cancervalue = event;
  }

  CancerHeartValueChange(event: any) {
    this.cancerheartvalue = event;
  }

  BeneficiaryValidation(event: any) {
    this.benificiaryvalidation = event;
  }

  SelectBeneficiary(event: any) {
    this.selectbeneficiary = event;
  }

  agentInfoValidity(data: boolean) {
    this.agentinfo = data;
  }
  btnAgentInfo() {
    if (this.childQuoteMngquoteBuyAgentinfo) {
      this.childQuoteMngquoteBuyAgentinfo.fnAgentInfo();
    }
  }
  handlePersonelInfo() {
    if (this.childQuoteMngquoteBuyPrsnlinfo) {
      this.childQuoteMngquoteBuyPrsnlinfo.onSubmitPersonelInfo();
    }
  }

  handleContratInfo() {
    if (this.childQuoteMngquoteBuyContinfo) {
      this.childQuoteMngquoteBuyContinfo.onSubmitContratInfo();
    }
  }
  handleHealthDetails() {
    if (this.childQuoteMngquoteBuyMedicdtls) {
      this.childQuoteMngquoteBuyMedicdtls.onSubmitHealthDetails();
    }
  }
  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }
    this.childQuoteMngquoteBuySummary.onsteppernext();
  }
  handleSumary() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummaryLife) {
      this.childQuoteMngquoteBuyPaysummaryLife.handlePaymentSubmited();
    }
  }

  handleConclude() {
    if (this.childQuoteMngquoteBuySummary) {
      this.childQuoteMngquoteBuySummary.onSubmitConclude();
    }
  }

  handleQuoteEtudeForms(){
    this.quoteManagerSteperForms = this.fb.group({
      'agentInfoForms': this.fb.group({
        'agentcode': ["", Validators.required],
      }),

      'personalInfoForms': this.fb.group({
        'title': ['',Validators.required],
        'lastname':['',Validators.required],
        'firstname': ['',Validators.required],
        'gender': ['',Validators.required],
        'iddoc':['',Validators.required],
        'docno': ['',Validators.required],
        'uploaddoc': [''],
      }),

      'contractInfoForms': this.fb.group({
        'paymentfreq': ["", Validators.required],
        'payableamt':['']
      }),

      'healthDetailsForms': this.fb.group({
        'numHeight': ['',Validators.required],
        'numWeight':['',Validators.required],
        'numBP': ['',Validators.required],
        'ddnCancer': ['',Validators.required],
        'ddnHeartDisease':['',Validators.required],
        'ddnHiv': ['',Validators.required],
        'ddnSelectHeartDisease': [''],
        'ddnCommonDisease': [''],
        'commondisease': [''],
        'ddnPulmonryDisease': [''],
        'pulmonarydisease': [''],
      }),

      'beneficiaryInfoForms': this.fb.group({
        'beneficiary': ["", Validators.required],
      }),

      'buySummaryForms':this.fb.group({
        'agentFormControl':[''],
        'titleFormControl':[''],
        'firstnameFormControl':[],
        'lastnameFormControl':[''],
        'genderFormControl': [''],
        'iddocFormControl':[''],
        'docnoFormControl':[''],
        'uploaddocFormControl':[''],
        'paymntfreqFormControl': [''],
        'amountFormControl': [''],
        'heightFormControl':[''],
        'weightFormControl':[''],
        'BPFormControl': [''],
        'ddnCancer': [''],
        'ddnHeartDisease': [''],
        'ddnCommonDisease': [''],
        'ddnPulmonaryDisease':[''],
        'ddnHiv': [''],
        'benfFormControl': [''],
        'accptFormControl': [''],
        'signatureField': [null],
        'sign':['']
      }),

      'paySummaryForms': this.fb.group({
        'offername': ['',Validators.required],
        'amt':['',Validators.required],
        'memfee': ['',Validators.required],
        'totamt': ['',Validators.required],
        'agencycode':['',Validators.required],
        'reeciptid': ['',Validators.required],
        'paymnt': [''],
        'paymentmethod': [''],
        'phoneNo': [''],
        'operatorfee':['']
      }),
    });
  }
}
