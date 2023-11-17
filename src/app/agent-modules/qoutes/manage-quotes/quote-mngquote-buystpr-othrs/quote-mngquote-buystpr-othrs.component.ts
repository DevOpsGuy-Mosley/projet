import { Component, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { MessageService } from 'primeng/api';
import { QuoteMngquoteBuyAgentinfoComponent } from '../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component';
import { QuoteMngquoteBuyBenfdtlsComponent } from '../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component';
import { QuoteMngquoteBuyContinfoComponent } from '../quote-mngquote-buy-continfo/quote-mngquote-buy-continfo.component';
import { QuoteMngquoteBuyPaysummaryLifeComponent } from '../quote-mngquote-buy-paysummary-life/quote-mngquote-buy-paysummary-life.component';
import { QuoteMngquoteBuyPrsnlinfoComponent } from '../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component';
import { QuoteMngquoteBuySummaryOthrsComponent } from '../quote-mngquote-buy-summary-othrs/quote-mngquote-buy-summary-othrs.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buystpr-othrs',
  templateUrl: './quote-mngquote-buystpr-othrs.component.html',
  styleUrls: ['./quote-mngquote-buystpr-othrs.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprOthrsComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyContinfoComponent)
  childQuoteMngquoteBuyContinfo: QuoteMngquoteBuyContinfoComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuySummaryOthrsComponent)
  childQuoteMngquoteBuySummaryOthrs: QuoteMngquoteBuySummaryOthrsComponent;
  @ViewChild(QuoteMngquoteBuyPaysummaryLifeComponent)
  childQuoteMngquoteBuyPaysummaryLife: QuoteMngquoteBuyPaysummaryLifeComponent;

  selectedIndex = 0;
  agentinfo: boolean = false;
  checkaccpt: boolean = false;
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;
  quoteManagerSteperForms: FormGroup;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder
  ) {
    this.handleQuoteEtudeForms();
  }

  ngOnInit(): void {}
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

  handleBeneficiary() {
    if (this.childQuoteMngquoteBuyBenfdtls) {
      this.childQuoteMngquoteBuyBenfdtls.onSubmitBeneficiary();
    }
  }
  handleSumary() {
    if (this.childQuoteMngquoteBuySummaryOthrs) {
      this.childQuoteMngquoteBuySummaryOthrs.onSubmitSumary();
    }
  }

  async handleSave() {
    if (this.childQuoteMngquoteBuyPaysummaryLife) {
      this.childQuoteMngquoteBuyPaysummaryLife.handlePaymentSubmited();
    }
  }

  handleInitialSumaryForms() {
    const {
      agentInfoForms,
      personalInfoForms,
      contractInfoForms,
      beneficiaryInfoForms,
    } = this.quoteManagerSteperForms.value;

      this.quoteManagerSteperForms?.get('formBuySummaryOthers')?.patchValue({
        agentFormControl: agentInfoForms.agentcode,
        titleFormControl: personalInfoForms.title|| "",
        firstnameFormControl:personalInfoForms.firstname,
        lastnameFormControl: personalInfoForms.lastname,
        genderFormControl: personalInfoForms.gender || "",
        iddocFormControl: personalInfoForms.iddoc|| "",
        docnoFormControl: personalInfoForms.docno || "",
        uploaddocFormControl: personalInfoForms.uploaddoc.name || "",
        paymntfreqFormControl: contractInfoForms.paymentfreq || "",
        amountFormControl: contractInfoForms.payableamt || '',
        benfFormControl: beneficiaryInfoForms.beneficiary|| "",
      });
  }

  handleQuoteEtudeForms() {
    this.quoteManagerSteperForms = this.fb.group({
      agentInfoForms: this.fb.group({
        agentcode: ['', Validators.required],
      }),

      personalInfoForms: this.fb.group({
        title: ['', Validators.required],
        lastname: ['', Validators.required],
        firstname: ['', Validators.required],
        gender: ['', Validators.required],
        iddoc: ['', Validators.required],
        docno: ['', Validators.required],
        uploaddoc: [''],
      }),

      contractInfoForms: this.fb.group({
        paymentfreq: ['', Validators.required],
        payableamt: [''],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ['', Validators.required],
      }),

      formBuySummaryOthers: this.fb.group({
        agentFormControl: [''],
        titleFormControl: [''],
        firstnameFormControl: [''],
        lastnameFormControl: [''],
        genderFormControl: [''],
        iddocFormControl: [''],
        docnoFormControl: [''],
        uploaddocFormControl: [''],
        paymntfreqFormControl: [''],
        amountFormControl: [''],
        benfFormControl: [''],
        accptFormControl: ['', Validators.pattern],
        signatureField: [''],
      }),

      paySummaryForms: this.fb.group({
        offername: ['', Validators.required],
        amt: ['', Validators.required],
        memfee: ['', Validators.required],
        totamt: ['', Validators.required],
        agencycode: ['', Validators.required],
        reeciptid: ['', Validators.required],
        paymnt: [''],
        paymentmethod: [''],
        phoneNo: [''],
        operatorfee: [''],
      }),
    });
  }
}
