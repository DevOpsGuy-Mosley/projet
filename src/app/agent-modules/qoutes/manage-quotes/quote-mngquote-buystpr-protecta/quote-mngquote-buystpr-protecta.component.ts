import { Component, Input, OnInit, ViewChild } from '@angular/core';
import { MatStepper } from '@angular/material/stepper';
import { MessageService } from 'primeng/api';
import { QuoteMngquoteBuyAgentinfoComponent } from '../quote-mngquote-buy-agentinfo/quote-mngquote-buy-agentinfo.component';
import { QuoteMngquoteBuyBenfdtlsComponent } from '../quote-mngquote-buy-benfdtls/quote-mngquote-buy-benfdtls.component';
import { QuoteMngquoteBuyProtectaContinfoComponent } from '../quote-mngquote-buy-protecta-continfo/quote-mngquote-buy-protecta-continfo.component';
import { QuoteMngquoteBuyProtectaMedicdtlsComponent } from '../quote-mngquote-buy-protecta-medicdtls/quote-mngquote-buy-protecta-medicdtls.component';
import { QuoteMngquoteBuyProtectaPaysumaryComponent } from '../quote-mngquote-buy-protecta-paysumary/quote-mngquote-buy-protecta-paysumary.component';
import { QuoteMngquoteBuyProtectaSummaryComponent } from '../quote-mngquote-buy-protecta-summary/quote-mngquote-buy-protecta-summary.component';
import { QuoteMngquoteBuyPrsnlinfoComponent } from '../quote-mngquote-buy-prsnlinfo/quote-mngquote-buy-prsnlinfo.component';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CustomerResp, ViewprotectaQuoteResp } from '&app/agent-modules/models';
import { CurrencyPipe, DatePipe } from '@angular/common'; 

@Component({
  selector: 'app-quote-mngquote-buystpr-protecta',
  templateUrl: './quote-mngquote-buystpr-protecta.component.html',
  styleUrls: ['./quote-mngquote-buystpr-protecta.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuystprProtectaComponent implements OnInit {
  @ViewChild('stepper') myStepper: MatStepper;
  @ViewChild(QuoteMngquoteBuyAgentinfoComponent)
  childQuoteMngquoteBuyAgentinfo: QuoteMngquoteBuyAgentinfoComponent;
  @ViewChild(QuoteMngquoteBuyPrsnlinfoComponent)
  childQuoteMngquoteBuyPrsnlinfo: QuoteMngquoteBuyPrsnlinfoComponent;
  @ViewChild(QuoteMngquoteBuyProtectaContinfoComponent)
  childQuoteMngquoteBuyProtectaContinfo: QuoteMngquoteBuyProtectaContinfoComponent;
  @ViewChild(QuoteMngquoteBuyProtectaMedicdtlsComponent)
  childQuoteMngquoteBuyProtectaMedicdtls: QuoteMngquoteBuyProtectaMedicdtlsComponent;
  @ViewChild(QuoteMngquoteBuyBenfdtlsComponent)
  childQuoteMngquoteBuyBenfdtls: QuoteMngquoteBuyBenfdtlsComponent;
  @ViewChild(QuoteMngquoteBuyProtectaSummaryComponent)
  childQuoteMngquoteBuyProtectaSummary: QuoteMngquoteBuyProtectaSummaryComponent;
  @ViewChild(QuoteMngquoteBuyProtectaPaysumaryComponent)
  childQuoteMngquoteBuyProtectaPaysumary: QuoteMngquoteBuyProtectaPaysumaryComponent;

  selectedIndex = 0;
  agentinfo: boolean = false;
  checkaccpt: boolean = false;
  cancervalue: boolean = false;
  benificiaryvalidation: boolean = false;
  selectbeneficiary: boolean = true;
  cancerheartvalue: boolean = false;

  @Input() quoteManagerSteperForms: FormGroup;
  customerResp: CustomerResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;

  constructor(
    private messageService: MessageService,
    private fb: FormBuilder,
    private currencypipe: CurrencyPipe,
    private datepipe: DatePipe
  ) {
    this.handleQuoteProtectaForms();
  }

  ngOnInit() {
    
    this.handleSumaryInitialValue()
  }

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

  agentInfoValidity(data: any) {
    this.agentinfo = data;
  }

  handleSumaryInitialValue() {
    console.log(
      'quoteManagerSteperForms value',
      this.quoteManagerSteperForms.value
    );

    const {
      agentInfoForms,
      personalInfoForms,
      contractInfoForms,
      healthDetailsForms,
      beneficiaryInfoForms,
    } = this.quoteManagerSteperForms.value;
    console.log("beneficiaryInfoForms",beneficiaryInfoForms)
    console.log("personalInfoForms",personalInfoForms)

    if (sessionStorage.getItem('buyprotecta') != null) {
      this.customerResp = JSON.parse(
        sessionStorage.getItem('buyprotecta') || ''
      );
    }
    
    this.quoteManagerSteperForms.get('protectaSummaryForm')?.setValue({
      txtAgent: agentInfoForms.agentcode??"",
      txtTitle: personalInfoForms.title || '',
      txtFirstname: personalInfoForms.firstname,
      txtLastname: personalInfoForms.lastname,
      txtGender: personalInfoForms.gender || '',
      txtIddoc: personalInfoForms.iddoc || '',
      txtDocno: personalInfoForms.docno || '',
      txtUploaddoc: personalInfoForms.uploaddoc.name || '',
      numAnualPremium: this.currencypipe.transform(
        contractInfoForms.numAnualPremium
          .toString()
          .replace(/\D/g, '')
          .replace(/^ +/, ''),
        'CAD',
        '',
        '1.0-0',
        'fr'
      ),
      numGuaranteedCapital: this.currencypipe.transform(
        contractInfoForms.numGuranteedCapital
          .toString()
          .replace(/\D/g, '')
          .replace(/^ +/, ''),
        'CAD',
        '',
        '1.0-0',
        'fr'
      ),
      dateEffective:
        this.datepipe.transform(
          contractInfoForms.ddnEffectiveDate,
          'yyyy-MM-dd'
        ) || '',
      dateDue:contractInfoForms.ddnDueDate??'',
      numHeight: healthDetailsForms.numHeight || '',
      numWeight: healthDetailsForms.numWeight || '',
      numBP: healthDetailsForms.numBP || '',
      txtCancer: healthDetailsForms.ddnCancer || '',
      txtHeartDisease: healthDetailsForms.ddnHeartDisease || '',
      txtCommonDisease: healthDetailsForms.ddnCommonDisease || '',
      txtPulmonaryDisease: healthDetailsForms.ddnPulmonryDisease || '',
      txtHiv: healthDetailsForms.ddnHiv || '',
      txtBenf: beneficiaryInfoForms.beneficiary || '',
      txtAccpt:''
    });
    console.log(
      ' after update quoteManagerSteperForms value',
      this.quoteManagerSteperForms.value
    );

  }

  handleQuoteProtectaForms() {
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
        numAnualPremium: ['', Validators.required],
        numGuranteedCapital: ['', Validators.required],
        ddnEffectiveDate: ['', Validators.required],
        ddnDueDate: [''],
      }),

      healthDetailsForms: this.fb.group({
        numHeight: [
          '',
          [
            Validators.required,
            Validators.minLength(1),
            Validators.maxLength(3),
            Validators.pattern('^[0-9]*$'),
          ],
        ],
        numWeight: [
          '',
          [
            Validators.required,
            Validators.minLength(1),
            Validators.maxLength(3),
            Validators.pattern('^[0-9]*$'),
          ],
        ],
        numBP: ['', Validators.required],
        ddnCancer: ['', Validators.required],
        ddnHeartDisease: ['', Validators.required],
        ddnHiv: ['', Validators.required],
        ddnSelectHeartDisease: [''],
        ddnCommonDisease: [''],
        commondisease: [''],
        ddnPulmonryDisease: [''],
      }),

      beneficiaryInfoForms: this.fb.group({
        beneficiary: ['', Validators.required],
      }),

      protectaSummaryForm: this.fb.group({
        txtAgent: [''],
        txtTitle: [''],
        txtFirstname: [''],
        txtLastname: [''],
        txtGender: [''],
        txtIddoc: [''],
        txtDocno: [''],
        txtUploaddoc: [''],
        numAnualPremium: [''],
        numGuaranteedCapital: [''],
        dateEffective: [''],
        dateDue: [''],
        numHeight: [''],
        numWeight: [''],
        numBP: [''],
        txtCancer: [''],
        txtHeartDisease: [''],
        txtCommonDisease: [''],
        txtPulmonaryDisease: [''],
        txtHiv: [''],
        txtBenf: [''],
        txtAccpt: ['', Validators.required],
      }),

      paySummaryForms: this.fb.group({
        txtProductName: ['', Validators.required],
        numAmount: ['', Validators.required],
        numMembershipFee: ['', Validators.required],
        numOperatorFee: ['', Validators.required],
        numTotalAmount: ['', Validators.required],
        txtAgencyCode: ['', Validators.required],
        txtReciptId: ['', Validators.required],
        datePaymnt: ['', Validators.required],
        ddnPaymentMethod: ['', Validators.required],
        phnPhoneNo: ['', Validators.required],
      }),
    });
  }
}
