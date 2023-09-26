import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MessageService } from 'primeng/api';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuySuccessmsgComponent } from '../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component';
import { DlgCommonPaymentComponent } from '&app/agent-modules/dlg-common-payment/dlg-common-payment.component';
import {
  CustomerReq,
  CustomerResp,
  CustomerDS,
} from '&app/agent-modules/models/CustomerDS';
import {
  ViewLifeQuotesReq,
  ViewLifeQuoteResp,
  ViewprotectaQuoteResp,
  ViewapaQuoteResp,
} from '&app/agent-modules/models/QuotesDS';
import { Errors } from '&app/agent-modules/models/commonDS';
import {
  Payment,
  LifeSubscriptionRequest,
  Files,
  BuypolicyDocuments,
  GetPolicyContractnoLifeReq,
  Insured,
  GetSycapaycontentReq,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
  CheckAgencyPolicyResp,
  GetPolicyContractNoResp,
} from '&app/agent-modules/models/subscriptionDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';

@Component({
  selector: 'app-quote-mngquote-buy-paysummary-life',
  templateUrl: './quote-mngquote-buy-paysummary-life.component.html',
  styleUrls: ['./quote-mngquote-buy-paysummary-life.component.scss'],
  providers: [DatePipe],
})
export class QuoteMngquoteBuyPaysummaryLifeComponent implements OnInit {
  minDate: Date;
  hideRequired = 'true';
  customerReq: CustomerReq = {
    customerId: 0,
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;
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
  insureddata: Insured = {
    identityDocumentCode: '',
    principal: false,
    sign: '',
    bloodPressure: '',
    weight: 0,
    height: 0,
    birthdate: '',
    email: '',
    phone: '',
    lastname: '',
    firstname: '',
    title: '',
    gender: '',
    identityDocumentNumber: '',
    healthResponses: [],
  };

  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: '',
    customerid: '',
    customerEmail: '',
    agentcode: '',
  };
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
  viewLifeQuoteResp: ViewLifeQuoteResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;
  MembershipFees: number = 0;
  TotalAmount: number = 0;
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  getPolicyContractNoResp: GetPolicyContractNoResp;
  totalamount: number;

  myFormPaySummary = this.formBuilder.group({
    offernameFormControl: new FormControl({ value: '', disabled: true }),
    amtFormControl: new FormControl({ value: '', disabled: true }),
    memfeeFormControl: new FormControl({ value: '', disabled: true }),
    operatorfeeFormControl: new FormControl({ value: '', disabled: true }),
    totamtFormControl: new FormControl({ value: '', disabled: true }),
    agencycodeFormControl: new FormControl('', [Validators.required]),
    reeciptidFormControl: new FormControl('', [Validators.required]),
    paymntFormControl: new FormControl('', [Validators.required]),
    paymentmethodFormControl: new FormControl('', [Validators.required]),
    phoneNoFormControl: new FormControl('', [Validators.required]),
  });
  productcode: any;
  date: any;

  constructor(
    private formBuilder: FormBuilder,
    private quoteservice: QuoteServiceService,
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private messageService: MessageService,
    private customerservice: CustomerServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    this.date = new Date();
    this.myFormPaySummary.patchValue({
      paymntFormControl: this.date,
    });

    this.viewLifeQuoteResp = this.quoteservice.getLifeQuoteDetails();
    this.agentDetails = JSON.parse(
      sessionStorage.getItem('agentdetails') || ''
    );
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (
      this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
        .haveExistingpolicy == true &&
      this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType == 0
    ) {
      this.totalamount =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr + 10000;

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr) {
        this.myFormPaySummary.patchValue(
          {
            amtFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr
                .toString()
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr + 10000) {
        this.myFormPaySummary.patchValue(
          {
            totamtFormControl: this.currencypipe.transform(
              (this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr + 10000)
                .toString()
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
    } else if (
      this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
        .haveExistingpolicy == false &&
      this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType == 0
    ) {
      this.totalamount =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr + 10000;

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr) {
        this.myFormPaySummary.patchValue(
          {
            amtFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr
                .toString()
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr + 10000) {
        this.myFormPaySummary.patchValue(
          {
            totamtFormControl: this.currencypipe.transform(
              (this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr + 10000)
                .toString()
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
    } else if (this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType == 1) {
      this.totalamount =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav + 10000;

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav) {
        this.myFormPaySummary.patchValue(
          {
            amtFormControl: this.currencypipe.transform(
              this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav
                .toString()
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav + 10000) {
        this.myFormPaySummary.patchValue(
          {
            totamtFormControl: this.currencypipe.transform(
              (this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav + 10000)
                .toString()
                .replace(/\D/g, '')
                .replace(/^ +/, ''),
              'CAD',
              '',
              '1.0-0',
              'fr'
            ),
          },
          { emitEvent: false }
        );
      }
    }

    let pdtname: string = '';
    if (this.productcode == 92) {
      pdtname = 'AZ Assur Solidas';
    } else if (this.productcode == 91) {
      pdtname = 'AZ Assur Etudes';
    } else if (this.productcode == 12) {
      pdtname = 'AZ Assur Retraite';
    }

    if (this.productcode == 92) {
      this.myFormPaySummary.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: '10 000',
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codeAgency,
      });
    } else if (this.productcode == 91) {
      this.myFormPaySummary.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: '10 000',
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codeAgency,
      });
    } else if (this.productcode == 12) {
      this.myFormPaySummary.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: '10 000',
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codeAgency,
      });
    }

    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate());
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
            await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
          ).subscribe(async (data) => {
            this.viewLifeQuoteResp = data;
            if (this.viewLifeQuoteResp.apistatus) {
              if (this.productcode == 92) {
                this.getPolicyContractnoLifeReq = JSON.parse(
                  this.quoteBuyServiceService.g_fnGetsolidasbuyreq()
                );
              } else if (this.productcode == 91) {
                this.getPolicyContractnoLifeReq = JSON.parse(
                  this.quoteBuyServiceService.g_fnGetetudessbuyreq()
                );
              } else if (this.productcode == 12) {
                this.getPolicyContractnoLifeReq = JSON.parse(
                  this.quoteBuyServiceService.g_fnGetretraitebuyreq()
                );
              }
              this.getPolicyContractnoLifeReq.subscriptionProductType = 0;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.amount =
                this.totalamount;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.paymentID =
                this.myFormPaySummary.value.reeciptidFormControl;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.status =
                'SUCCESS';

              this.getPolicyContractnoLifeReq.customerEmail =
                this.customerResp.customerdetails.emailId;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.subscriberEmail =
                this.customerResp.customerdetails.emailId;
              this.getPolicyContractnoLifeReq.productCode =
                sessionStorage.getItem('prodtcode') || '';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.planCode =
                Number(this.viewLifeQuoteResp.plancode);
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.bankCode =
                'CI001';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.bankBranchCode =
                '10001';
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.accountNumber =
                '01234567891234';
              this.getPolicyContractnoLifeReq.quoteid =
                sessionStorage.getItem('quotid') || '';

              if (
                this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
                  .haveExistingpolicy
              ) {
                this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.monthlyContribution =
                  this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr;
              } else {
                this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.monthlyContribution =
                  this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr;
              }

              let payDate: Date = this.myFormPaySummary.value.paymntFormControl;
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.date =
                this.datepipe.transform(payDate, 'yyyy-MM-dd') || '';

              if (this.productcode == 92) {
                this.quoteBuyServiceService.g_fnSetsolidasbuyreq(
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
              } else if (this.productcode == 91) {
                this.quoteBuyServiceService.g_fnSetetudessbuyreq(
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
              } else if (this.productcode == 12) {
                this.quoteBuyServiceService.g_fnSetretraitebuyreq(
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
              }
              console.log(JSON.stringify(this.getPolicyContractnoLifeReq));

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode =
                this.myFormPaySummary.value.paymentmethodFormControl;

              if (
                this.myFormPaySummary.value.paymentmethodFormControl ==
                  'MP001' ||
                this.myFormPaySummary.value.paymentmethodFormControl ==
                  'Master' ||
                this.myFormPaySummary.value.paymentmethodFormControl == 'VISA'
              ) {
                this.getSycapaycontentReq.amount = this.totalamount;
                this.getSycapaycontentReq.customerEmail =
                  this.customerResp.customerdetails.emailId;
                this.getSycapaycontentReq.mobileNo =
                  this.myFormPaySummary.value.phoneNoFormControl;

                if (
                  this.myFormPaySummary.value.paymentmethodFormControl ==
                  'MP001'
                ) {
                  this.getSycapaycontentReq.paymentMethodType = 0;
                } else if (
                  this.myFormPaySummary.value.paymentmethodFormControl == 'VISA'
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

                this.quoteBuyServiceService.setSycapaycontentReqValue(
                  this.getSycapaycontentReq
                );

                (
                  await this.quoteBuyServiceService.GetSycapaycontent(
                    this.getSycapaycontentReq
                  )
                ).subscribe(async (data) => {
                  this.getSycapaycontentResp = data;
                  if (this.getSycapaycontentResp.apiStatus) {
                    this.quoteBuyServiceService.setSycapaycontentRespValue(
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
                (
                  await this.quoteBuyServiceService.BuyLife(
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
