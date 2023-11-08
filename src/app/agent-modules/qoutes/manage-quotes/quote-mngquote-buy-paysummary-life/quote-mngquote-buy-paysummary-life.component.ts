import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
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
import { UserModule } from '&app/@shares';
import { UserService } from '&app/@core/services/user-service';
import { ProductCode, ProductName } from '&app/agent-modules/models';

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
  agentDetails: UserModule;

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

  productcode: string;
  productCodeToNumber: number;
  date: any;
  @Input() quoteManagerSteperForms: FormGroup;

  constructor(
    private quoteservice: QuoteServiceService,
    private dialog: MatDialog,
    private quoteBuyServiceService: QuoteBuyServiceService,
    private customerservice: CustomerServiceService,
    private datepipe: DatePipe,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.date = new Date();
    this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue({
      paymntFormControl: this.date,
    });

    this.viewLifeQuoteResp = this.quoteservice.getLifeQuoteDetails();
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    this.productCodeToNumber = Number(this.productcode);
    if (
      this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
        .haveExistingpolicy &&
      this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType === 0
    ) {
      this.totalamount =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr + 10000;

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.newContr) {
        this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue(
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
        this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue(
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
      !this.viewLifeQuoteResp.lifeQuoteCalcObj.lifeQuoteCalcinputsObj
        .haveExistingpolicy &&
      !this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType
    ) {
      this.totalamount =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr + 10000;

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.curntContr) {
        this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue(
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
        this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue(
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
    } else if (this.viewLifeQuoteResp.lifeQuoteCalcObj.subscriptionType === 1) {
      this.totalamount =
        this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav + 10000;

      if (this.viewLifeQuoteResp.lifeQuoteCalcObj.benefitTermSav) {
        this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue(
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
        this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue(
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
    if (this.productCodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      pdtname = ProductName.AZ_ASSUR_SOLIDAS;
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      pdtname = ProductName.AZ_ASSUR_ETUDES;
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      pdtname = ProductName.AZ_ASSUR_RETRAITE;
    }

    if (this.productCodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
      this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: '10 000',
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codedp,
      });
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_ETUDES) {
      this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: '10 000',
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codedp,
      });
    } else if (this.productCodeToNumber === ProductCode.AZ_ASSUR_RETRAITE) {
      this.quoteManagerSteperForms.get('paySummaryForms')?.patchValue({
        offernameFormControl: pdtname,
        memfeeFormControl: '10 000',
        operatorfeeFormControl: 0,
        agencycodeFormControl: this.agentDetails.codedp,
      });
    }

    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate());
  }

  async Submit() {
    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('offername')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('offername')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('amt')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('amt')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('memfee')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('memfee')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('totamt')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('totamt')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('agencycode')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('agencycode')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('reeciptid')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('reeciptid')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('paymnt')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('paymnt')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('paymentmethod')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('paymentmethod')
      ?.updateValueAndValidity();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('phoneNo')
      ?.markAsTouched();

    this.quoteManagerSteperForms
      .get('paySummaryForms')
      ?.get('phoneNo')
      ?.updateValueAndValidity();

    let customrId = sessionStorage.getItem('custmrid') || '';
    let quoteid = sessionStorage.getItem('quotid') || '';

    this.customerReq.customerId = Number(customrId);
    this.viewLifeQuotesReq.customerEmail = '';
    this.viewLifeQuotesReq.customerid = customrId.toString();
    this.viewLifeQuotesReq.quoteid = quoteid.toString();

    (await this.customerservice.getCustomerDetails(this.customerReq)).subscribe(
      async (data: any) => {
        this.customerResp = data;
        if (this.customerResp.apistatus) {
          (
            await this.quoteservice.LifeQuotesView(this.viewLifeQuotesReq)
          ).subscribe(async (data) => {
            this.viewLifeQuoteResp = data;
            if (this.viewLifeQuoteResp.apistatus) {
              const formsValues =
                this.quoteManagerSteperForms?.value?.buySummaryForms;

              if (this.productCodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
                this.getPolicyContractnoLifeReq = JSON.parse(
                  this.quoteBuyServiceService.g_fnGetsolidasbuyreq()
                );
              } else if (
                this.productCodeToNumber === ProductCode.AZ_ASSUR_ETUDES
              ) {
                this.getPolicyContractnoLifeReq = JSON.parse(
                  this.quoteBuyServiceService.g_fnGetetudessbuyreq()
                );
              } else if (
                this.productCodeToNumber === ProductCode.AZ_ASSUR_RETRAITE
              ) {
                this.getPolicyContractnoLifeReq = JSON.parse(
                  this.quoteBuyServiceService.g_fnGetretraitebuyreq()
                );
              }
              this.getPolicyContractnoLifeReq.subscriptionProductType = 0;

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.amount =
                this.totalamount;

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

              let payDate: Date = formsValues?.paymntFormControl 
              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.date =
                this.datepipe.transform(payDate, 'yyyy-MM-dd') || '';

              if (this.productCodeToNumber === ProductCode.AZ_ASSUR_SOLIDAS) {
                this.quoteBuyServiceService.g_fnSetsolidasbuyreq(
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
              } else if (
                this.productCodeToNumber === ProductCode.AZ_ASSUR_ETUDES
              ) {
                this.quoteBuyServiceService.g_fnSetetudessbuyreq(
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
              } else if (
                this.productCodeToNumber === ProductCode.AZ_ASSUR_RETRAITE
              ) {
                this.quoteBuyServiceService.g_fnSetretraitebuyreq(
                  JSON.stringify(this.getPolicyContractnoLifeReq)
                );
              }

              this.getPolicyContractnoLifeReq.lifeSubscriptionRequest.payment.channelCode = formsValues?.paymentmethodFormControl

              if (
                formsValues?.paymentmethodFormControl === 'MP001' ||
                formsValues?.paymentmethodFormControl === 'Master' ||
                formsValues?.paymentmethodFormControl === 'VISA'
              ) {
                this.getSycapaycontentReq.amount = this.totalamount;

                this.getSycapaycontentReq.customerEmail =
                  this.customerResp.customerdetails.emailId;

                this.getSycapaycontentReq.mobileNo =
                formsValues?.phoneNoFormControl

                if (
                  formsValues?.paymentmethodFormControl === 'MP001'
                ) {
                  this.getSycapaycontentReq.paymentMethodType = 0;
                } else if (
                  formsValues?.paymentmethodFormControl  === 'VISA'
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

                    this.dialog.open(DlgCommonPaymentComponent, {
                      height: '60%',
                      width: '60%',
                    });
                  }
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
                });
              }
            }
          });
        }
      }
    );
  }
}
