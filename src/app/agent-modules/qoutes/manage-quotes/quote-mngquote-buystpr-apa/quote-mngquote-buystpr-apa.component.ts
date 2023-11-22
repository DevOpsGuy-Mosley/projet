import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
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
  quoteApaSteperForms: FormGroup;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder
  ) {
    this.handleQuoteEtudeForms();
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

 

  async btnSave() {
    if (this.childQuoteMngquoteBuyPaysummary) {
      this.childQuoteMngquoteBuyPaysummary.Submit();
    }
  }

  handleSumaryInitialValue() {
    const agentInfoFormsValues = this.quoteApaSteperForms?.value?.agentInfoForms
    const personalInfoFormsValues = this.quoteApaSteperForms?.value?.personalInfoForms
    const contractInfoFormsValues = this.quoteApaSteperForms?.value?.contractInfoForms
    const beneficiaryInfoFormsValues = this.quoteApaSteperForms?.value?.beneficiaryInfoForms

    this.quoteApaSteperForms.get('buySummaryForms')?.patchValue({
      agentFormControl: agentInfoFormsValues.agentcodeFormControl,
        phoneFormControl: personalInfoFormsValues.phoneFormControl,
        mailFormControl:personalInfoFormsValues.mailFormControl,
        genderFormControl: personalInfoFormsValues.genderFormControl,
        dobFormControl:personalInfoFormsValues.dobFormControl,
        iddocFormControl:personalInfoFormsValues.iddocFormControl,
        docnoFormControl:personalInfoFormsValues.docnoFormControl,
        uploaddocFormControl:personalInfoFormsValues.uploaddoc.name,
        manualworkFormControl: contractInfoFormsValues.manualworkFormControl,
        deathFormControl:contractInfoFormsValues.deathFormControl,
        disabilityFormControl: contractInfoFormsValues.disabilityFormControl,
        totcostFormControl:contractInfoFormsValues.totcostFormControl,
        effdateFormControl: contractInfoFormsValues.effdateFormControl,
        duedateFormControl: contractInfoFormsValues.duedateFormControl,
        benfFormControl: beneficiaryInfoFormsValues.selctbenfFormControl,
        accptFormControl: [''],
       sign:''
    });
  }

  handleQuoteEtudeForms() {
    this.quoteApaSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcodeFormControl: ['', Validators.required],
      }),

      personalInfoForms: this.fb.group({
        phoneFormControl: ['', Validators.required],
        mailFormControl: ['', Validators.required],
        genderFormControl: ['', Validators.required],
        dobFormControl: ['', Validators.required],
        iddocFormControl: ['', Validators.required],
        docnoFormControl: ['', Validators.required],
        uploaddoc:['']
      }),

      contractInfoForms: this.fb.group({
        actFormControl: ['', Validators.required],
        amtFormControl: ['', Validators.required],
        manualworkFormControl: ['', Validators.required],
        deathFormControl: ['', Validators.required],
        disabilityFormControl: ['', Validators.required],
        totcostFormControl: ['', Validators.required],
        effdateFormControl: ['', Validators.required],
        duedateFormControl: ['', Validators.required],
      }),

      beneficiaryInfoForms: this.fb.group({
        selctbenfFormControl: ['', Validators.required],
      }),

      buySummaryForms: this.fb.group({
        agentFormControl: [''],
        phoneFormControl: [''],
        mailFormControl: [''],
        genderFormControl: [''],
        dobFormControl: [''],
        iddocFormControl: [''],
        docnoFormControl: [''],
        uploaddocFormControl: [''],
        actFormControl: [''],
        manualworkFormControl: [''],
        deathFormControl: [''],
        disabilityFormControl: [''],
        totcostFormControl: [''],
        effdateFormControl: [''],
        duedateFormControl: [''],
        benfFormControl: [''],
        accptFormControl: ['',Validators.required],
        sign:['',Validators.required]
      }),

      paySummaryForms: this.fb.group({
        offernameFormControl: [''],
        amtFormControl: [''],
        memfeeFormControl: [''],
        totamtFormControl: ['', Validators.required],
        agencycodeFormControl: ['', Validators.required],
        reeciptidFormControl: ['', Validators.required],
        paymntFormControl: ['', Validators.required],
        paymentmethodFormControl: ['', Validators.required],
        phoneNoFormControl: ['', Validators.required],
      }),
    });
  }
}
