import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuySuccessmsgComponent } from '../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component';
import { DlgCommonPaymentComponent } from '&app/agent-modules/dlg-common-payment/dlg-common-payment.component';
import {
  CustomerReq,
  CustomerResp,
} from '&app/agent-modules/models/CustomerDS';
import {
  ViewLifeQuotesReq,
  ViewprotectaQuoteResp,
  QuoteDetailsResp,
} from '&app/agent-modules/models/QuotesDS';
import { Errors } from '&app/agent-modules/models/commonDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import {
  GetSycapaycontentReq,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
  Files,
  Payment,
  LifeSubscriptionRequest,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  GetPolicyContractNoResp,
} from '&app/agent-modules/models/subscriptionDS';

@Component({
  selector: 'app-quote-mngquote-buy-protecta-paysumary',
  templateUrl: './quote-mngquote-buy-protecta-paysumary.component.html',
  styleUrls: ['./quote-mngquote-buy-protecta-paysumary.component.scss'],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyProtectaPaysumaryComponent implements OnInit {
  minDate: Date;
  hideRequired = 'true';

  MembershipFees: number = 0;
  TotalAmount: number = 0;
  totalamount: number;
  totalamt: any;
  numTotalAmount: any;

  productcode: any;
  date: any;
  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;

  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: '',
    productCode: '',
    serializeContents: '',
    amount: 0,
    mobileNo: '',
    subscriptionProductType: SubscriptionProductType.Life,
    paymentMethodType: 0,
  };
  errors: Errors = {
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: '',
  };
  sycapayHtmlDetealis: SycapayHtmlDetealis = {
    url: '',
    amount: '',
    token: '',
    sucessurl: '',
    failureurl: '',
    telephonno: '',
    lastname: '',
    firstname: '',
    numcommande: '',
    marchandid: '',
    email: '',
  };
  getSycapaycontentResp: GetSycapaycontentResp = {
    token: '',
    apiStatus: false,
    apiErrorDtls: this.errors,
    htmlDetealis: this.sycapayHtmlDetealis,
  };
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: '',
    customerid: '',
    customerEmail: '',
    agentcode: '',
  };
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  file: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];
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
    bankCode: 'CI001',
    bankBranchCode: '10001',
    accountNumber: '01234567891234',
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

  agentDetails: RepresentativeAgentDto = {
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
  getPolicyContractNoResp: GetPolicyContractNoResp;
  quoteDetailsResp: QuoteDetailsResp;

  fGprotectaPaySummary = this.formBuilder.group({
    txtProductName: new FormControl({ value: '', disabled: true }),
    numAmount: new FormControl({ value: '', disabled: true }),
    numMembershipFee: new FormControl({ value: '', disabled: true }),
    numOperatorFee: new FormControl({ value: '', disabled: true }),
    numTotalAmount: new FormControl({ value: '', disabled: true }),
    txtAgencyCode: new FormControl('', [Validators.required]),
    txtReciptId: new FormControl('', [Validators.required]),
    datePaymnt: new FormControl('', [Validators.required]),
    ddnPaymentMethod: new FormControl('', [Validators.required]),
    phnPhoneNo: new FormControl('', [Validators.required]),
  });

  constructor(
    private formBuilder: FormBuilder,
    private dialog: MatDialog,
    private quoteBuyService: QuoteBuyServiceService,
    private quoteservice: QuoteServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private customerservice: CustomerServiceService
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    this.date = new Date();
    this.fGprotectaPaySummary.patchValue({
      datePaymnt: this.date,
    });

    this.viewprotectaQuoteResp = this.quoteservice.getProtectaQuoteDetails();
    this.agentDetails = JSON.parse(
      sessionStorage.getItem('agentdetails') || ''
    );
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    this.quoteDetailsResp = this.quoteservice.getQuoteDetails();

    let pdtname: string = '';
    if (this.productcode == 11) {
      pdtname = 'AZ Assur Protecta';
    } else {
    }

    this.fGprotectaPaySummary.patchValue({
      txtProductName: pdtname,
      numMembershipFee: '5 000',
      numOperatorFee: 0,
      txtAgencyCode: this.agentDetails.codeAgency,
      numAmount:
        this.viewprotectaQuoteResp.protectaCalcObjresp
          .lifeQuoteProtectaQouteCalcsobj.prime_annuelle,
    });

    this.numTotalAmount =
      this.viewprotectaQuoteResp.protectaCalcObjresp
        .lifeQuoteProtectaQouteCalcsobj.prime_annuelle + 5000;
    console.log('1', this.numTotalAmount);

    this.totalamt = this.currencypipe.transform(
      this.numTotalAmount.toString().replace(/\D/g, '').replace(/^ +/, ''),
      'CAD',
      '',
      '1.0-0',
      'fr'
    );
    console.log('2', this.totalamt);
    this.fGprotectaPaySummary.patchValue({
      numTotalAmount: this.totalamt,
    });
  }

  async Submit() {
    console.log('1');
    let customrId = sessionStorage.getItem('custmrid') || '';
    let quoteid = sessionStorage.getItem('quotid') || '';
    this.customerReq.customerId = Number(customrId);
    this.viewLifeQuotesReq.customerEmail = '';
    this.viewLifeQuotesReq.customerid = customrId.toString();
    this.viewLifeQuotesReq.quoteid = quoteid.toString();

    this.productcode = sessionStorage.getItem('prodtcode') || '';

    (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
      async (data) => {
        this.customerResp = data;
        if (this.customerResp.apistatus) {
          (
            await this.quoteservice.ProtectaQuoteView(this.viewLifeQuotesReq)
          ).subscribe(async (data) => {
            this.viewprotectaQuoteResp = data;
            if (this.viewprotectaQuoteResp.apistatus) {
              this.getPolicyContractnoLifeReq = JSON.parse(
                this.quoteBuyService.g_fnGetprotectabuyreq()
              );

              this.getPolicyContractnoLifeReq.subscriptionProductType = 0;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.amount =
                this.totalamount;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.paymentID =
                this.fGprotectaPaySummary.value.txtReciptId;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.status =
                'SUCCESS';

              this.getPolicyContractnoLifeReq.customerEmail =
                this.customerResp.customerdetails.emailId;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.subscriberEmail =
                this.customerResp.customerdetails.emailId;
              this.getPolicyContractnoLifeReq.productCode =
                sessionStorage.getItem('prodtcode') || '';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.planCode =
                Number(this.viewprotectaQuoteResp.plancode);
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.bankCode =
                'CI001';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.bankBranchCode =
                '10001';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.accountNumber =
                '01234567891234';
              this.getPolicyContractnoLifeReq.quoteid =
                sessionStorage.getItem('quotid') || '';
              let payDate: Date = this.fGprotectaPaySummary.value.datePaymnt;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.date =
                this.datepipe.transform(payDate, 'yyyy-MM-dd') || '';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.guaranteedCapital =
                Number(sessionStorage.getItem('guarancaptl') || '');
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.durationOfContribution = 12;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.retirementAge =
                this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.age_ret;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.annualDeathPremium =
                this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.prime_annuelle;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.monthlyContribution =
                this.viewprotectaQuoteResp.protectaCalcObjresp.lifeQuoteProtectaQouteCalcsobj.duree_en_annee;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.periodicity =
                'YEARLY';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.amount =
                this.numTotalAmount;

              this.quoteBuyService.g_fnSetprotectabuyreq(
                JSON.stringify(this.getPolicyContractnoLifeReq)
              );
              console.log(JSON.stringify(this.getPolicyContractnoLifeReq));

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                this.fGprotectaPaySummary.value.ddnPaymentMethod;

              if (
                this.fGprotectaPaySummary.value.ddnPaymentMethod == 'MP001' ||
                this.fGprotectaPaySummary.value.ddnPaymentMethod == 'Master' ||
                this.fGprotectaPaySummary.value.ddnPaymentMethod == 'VISA'
              ) {
                this.getSycapaycontentReq.amount = this.totalamount;
                this.getSycapaycontentReq.customerEmail =
                  this.customerResp.customerdetails.emailId;
                this.getSycapaycontentReq.mobileNo =
                  this.fGprotectaPaySummary.value.phnPhoneNo;

                if (
                  this.fGprotectaPaySummary.value.ddnPaymentMethod == 'MP001'
                ) {
                  this.getSycapaycontentReq.paymentMethodType = 0;
                } else if (
                  this.fGprotectaPaySummary.value.ddnPaymentMethod == 'VISA'
                ) {
                  this.getSycapaycontentReq.paymentMethodType = 2;
                  this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                    'MP002';
                } else {
                  this.getSycapaycontentReq.paymentMethodType = 3;
                  this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                    'MP002';
                }
                this.getSycapaycontentReq.subscriptionProductType = 0;
                this.getSycapaycontentReq.productCode = this.productcode;
                this.getSycapaycontentReq.serializeContents = JSON.stringify(
                  this.getPolicyContractnoLifeReq
                );
                console.log('sycapay req', this.getSycapaycontentReq);

                this.quoteBuyService.setSycapaycontentReqValue(
                  this.getSycapaycontentReq
                );

                (
                  await this.quoteBuyService.GetSycapaycontent(
                    this.getSycapaycontentReq
                  )
                ).subscribe(async (data) => {
                  this.getSycapaycontentResp = data;
                  if (this.getSycapaycontentResp.apiStatus) {
                    this.quoteBuyService.setSycapaycontentRespValue(
                      this.getSycapaycontentResp
                    );

                    const str =
                      sessionStorage.getItem('agentdetails') || 'empty';
                    localStorage.setItem('agentdetails', str);
                    this.dialog.open(DlgCommonPaymentComponent, {
                      height: '60%',
                      width: '60%',
                    });
                  }
                  console.log(this.getSycapaycontentResp);
                });
              } else {
                console.log(
                  'req',
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
                (
                  await this.quoteBuyService.BuyLife(
                    this.getPolicyContractnoLifeReq
                  )
                ).subscribe(async (data) => {
                  this.getPolicyContractNoResp = data;
                  if (this.getPolicyContractNoResp.apiStatus) {
                    this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);
                    sessionStorage.setItem(
                      'policynum',
                      this.getPolicyContractNoResp.contractNumber
                    );
                  }
                  console.log(this.getPolicyContractNoResp);
                });
              }
            }
          });
        }
      }
    );
  }
}
