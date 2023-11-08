import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { Router } from '@angular/router';
import { MessageService } from 'primeng/api';
import { QuoteMngquoteBuyApaAgentinfoComponent } from '../quote-mngquote-buy-apa-agentinfo/quote-mngquote-buy-apa-agentinfo.component';
import { QuoteMngquoteBuyApaBenfdtlsComponent } from '../quote-mngquote-buy-apa-benfdtls/quote-mngquote-buy-apa-benfdtls.component';
import { QuoteMngquoteBuyApaContdtlsComponent } from '../quote-mngquote-buy-apa-contdtls/quote-mngquote-buy-apa-contdtls.component';
import { QuoteMngquoteBuyApaPrsnlinfoComponent } from '../quote-mngquote-buy-apa-prsnlinfo/quote-mngquote-buy-apa-prsnlinfo.component';
import { QuoteMngquoteBuyApaSummaryComponent } from '../quote-mngquote-buy-apa-summary/quote-mngquote-buy-apa-summary.component';
import { QuoteMngquoteBuyPaysummaryComponent } from '../quote-mngquote-buy-paysummary/quote-mngquote-buy-paysummary.component';
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
  GetPolicyContractNoResp,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buystpr-apa',
  templateUrl: './quote-mngquote-buystpr-apa.component.html',
  styleUrls: ['./quote-mngquote-buystpr-apa.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprApaComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyApaAgentinfoComponent)
  childQuoteMngquoteBuyApaAgentinfo: QuoteMngquoteBuyApaAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyApaPrsnlinfoComponent)
  childQuoteMngquoteBuyApaPrsnlinfo: QuoteMngquoteBuyApaPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyApaContdtlsComponent)
  childQuoteMngquoteBuyApaContdtls: QuoteMngquoteBuyApaContdtlsComponent;
  @ViewChild(QuoteMngquoteBuyApaBenfdtlsComponent)
  childQuoteMngquoteBuyApaBenfdtls: QuoteMngquoteBuyApaBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuyApaSummaryComponent)
  childQuoteMngquoteBuyApaSummary: QuoteMngquoteBuyApaSummaryComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryComponent)
  childQuoteMngquoteBuyPaysummary: QuoteMngquoteBuyPaysummaryComponent;

  selectedIndex = 0;
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: '',
  };
  apaUnderwriter: ApaUnderwriter = {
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
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  inputApa: InputApa = {
    email: '',
    payment: this.payment,
    apaUnderwriter: this.apaUnderwriter,
    sign: '',
    typeBeneficiaire: '',
    beneficiaries: [],
    codeAgent: '',
  };

  apinamerq: GetPolicyContractnoApaReq = {
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputAPA: this.inputApa,
    quoteid: '',
  };
  getPolicyContractNoResp: GetPolicyContractNoResp;
  agentinfo: boolean = false;
  checkaccpt: boolean = false;
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;

  quoteManagerSteperForms: FormGroup;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder
  ) {
    this.handleQuoteEtudeForms()
  }

  ngOnInit(): void {}
  ngOndestroy() {
    sessionStorage.removeItem('arbenificiary');
    sessionStorage.removeItem('buyapa');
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
    if (this.childQuoteMngquoteBuyApaAgentinfo) {
      this.childQuoteMngquoteBuyApaAgentinfo.btnAgntInfo();
    }
  }
  handlePersonelInfo() {
    if (this.childQuoteMngquoteBuyApaPrsnlinfo) {
      this.childQuoteMngquoteBuyApaPrsnlinfo.btnPsnlInfo();
    }
  }

  handleContratInfo() {
    if (this.childQuoteMngquoteBuyApaContdtls) {
      this.childQuoteMngquoteBuyApaContdtls.handleContratInfo();
    }
  }

  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyApaBenfdtls) {
      this.childQuoteMngquoteBuyApaBenfdtls.handleBeneficiary();
    }
    this.childQuoteMngquoteBuyApaSummary.onsteppernext();
  }
  handleSumary() {
    if (this.childQuoteMngquoteBuyApaSummary) {
      this.childQuoteMngquoteBuyApaSummary.handleSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummary) {
      this.childQuoteMngquoteBuyPaysummary.Submit();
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
        'beneficiary': [''],
        'accpt': [''],
        'signatureField': [''],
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
      }),
    });
  }
}
