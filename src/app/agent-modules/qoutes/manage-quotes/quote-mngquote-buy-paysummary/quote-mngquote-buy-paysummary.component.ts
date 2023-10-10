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
import { Beneficiary, Errors } from '&app/agent-modules/models/commonDS';
import {
  BuypolicyDocuments,
  ApaUnderwriter,
  Payment,
  InputApa,
  GetPolicyContractnoApaReq,
  CheckAgencyPolicyResp,
  GetPolicyContractNoResp,
  GetSycapaycontentReq,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
} from '&app/agent-modules/models/subscriptionDS';
import { CustomerServiceService } from '&app/agent-modules/services/customer-service.service';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-quote-mngquote-buy-paysummary',
  templateUrl: './quote-mngquote-buy-paysummary.component.html',
  styleUrls: ['./quote-mngquote-buy-paysummary.component.scss'],
  providers: [MessageService],
})
export class QuoteMngquoteBuyPaysummaryComponent implements OnInit {
  minDate: Date;
  hideRequired = 'true';
  customerReq: CustomerReq = {
    customerId: 0,
  };
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: '',
  };
  customerResp: CustomerResp;
  customerDS: CustomerDS;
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
  artblBenificiary: Beneficiary[] = [];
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
  agentDetails: UserModels;
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: '',
    customerid: '',
    customerEmail: '',
    agentcode: '',
  };

  viewLifeQuoteResp: ViewLifeQuoteResp;
  viewprotectaQuoteResp: ViewprotectaQuoteResp;
  viewapaQuoteResp: ViewapaQuoteResp;
  MembershipFees: number = 0;
  TotalAmount: number = 0;
  checkAgencyPolicyResp: CheckAgencyPolicyResp;
  getPolicyContractNoResp: GetPolicyContractNoResp;

  myFormPaySummary = this.formBuilder.group({
    offernameFormControl: new FormControl({ value: '', disabled: true }),
    amtFormControl: new FormControl({ value: '', disabled: true }),
    memfeeFormControl: new FormControl({ value: '', disabled: true }),
    // operatorfeeFormControl: new FormControl ({value: '', disabled: true}),
    totamtFormControl: new FormControl({ value: '', disabled: true }),
    agencycodeFormControl: new FormControl('', [Validators.required]),
    reeciptidFormControl: new FormControl('', [Validators.required]),
    paymntFormControl: new FormControl('', [Validators.required]),
    paymentmethodFormControl: new FormControl('', [Validators.required]),
    phoneNoFormControl: new FormControl('', [Validators.required]),
  });
  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: '',
    productCode: '',
    serializeContents: '',
    amount: 0,
    mobileNo: '',
    subscriptionProductType: SubscriptionProductType.APA,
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
    private dateAdapter: DateAdapter<Date>,
    private jwtService: JwtService,
    private cookieService: CookieService
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit(): void {
    this.agentDetails = JSON.parse(this.cookieService.get('CURRENT_USER'))
    this.date = new Date();
    this.myFormPaySummary.patchValue({
      paymntFormControl: this.date,
    });

    this.viewapaQuoteResp = this.quoteservice.getApaQuoteDetails();
   
    if (
      this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid
    ) {
      this.myFormPaySummary.patchValue(
        {
          amtFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid
              .toString()
              .replace(/\D/g, '')
              .replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
          totamtFormControl: this.currencypipe.transform(
            this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid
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

    this.myFormPaySummary.patchValue({
      offernameFormControl: sessionStorage.getItem('pdtname') || '',
      // amtFormControl: this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid,
      memfeeFormControl: 0,
      // totamtFormControl:this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid,
      agencycodeFormControl: this.agentDetails.codeAgency,
    });

    this.minDate = new Date();
    this.minDate.setDate(this.minDate.getDate());
  }

  async Submit() {
    let customrId = sessionStorage.getItem('custmrid') || '';
    let quoteid = sessionStorage.getItem('quotid') || '';
    this.customerReq.customerId = Number(customrId);
    this.viewLifeQuotesReq.customerEmail = '';
    this.viewLifeQuotesReq.customerid = customrId.toString();
    this.viewLifeQuotesReq.quoteid = quoteid.toString();

    (await this.customerservice.CustomerDetails(this.customerReq)).subscribe(
      async (data) => {
        this.customerResp = data;
        if (this.customerResp.apistatus) {
          (
            await this.quoteservice.APAQuoteView(this.viewLifeQuotesReq)
          ).subscribe(async (data) => {
            this.viewapaQuoteResp = data;
            if (this.viewapaQuoteResp.apistatus) {
              this.apinamerq = JSON.parse(
                sessionStorage.getItem('apabuyreq') || ''
              );
              this.apinamerq.inputAPA.apaUnderwriter =
                this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj;
              this.apinamerq.inputAPA.payment.amount =
                this.myFormPaySummary.value.amtFormControl;

              this.apinamerq.quoteid = this.viewapaQuoteResp.quoteid;
              this.apinamerq.subscriptionProductType = 3;
              this.apinamerq.customerEmail =
                this.customerResp.customerdetails.emailId;
              this.apinamerq.inputAPA.email =
                this.customerResp.customerdetails.emailId;
              this.apinamerq.customerEmail =
                this.customerResp.customerdetails.emailId;
              this.apinamerq.productCode =
                sessionStorage.getItem('prodtcode') || '';

              this.apinamerq.inputAPA.payment.status = 'SUCCESS';
              this.apinamerq.inputAPA.payment.amount =
                this.viewapaQuoteResp.apaquoteValuesObj.tarificateurAPAObj.premiumPaid;
              this.apinamerq.inputAPA.payment.paymentID =
                this.myFormPaySummary.value.reeciptidFormControl;
              this.apinamerq.inputAPA.payment.channelCode =
                this.myFormPaySummary.value.paymentmethodFormControl;

              let datepy: Date = this.myFormPaySummary.value.paymntFormControl;
              this.apinamerq.inputAPA.payment.date =
                this.datepipe.transform(datepy, 'yyyy-MM-dd') || '';
              console.log(JSON.stringify(this.apinamerq));

              sessionStorage.setItem(
                'apabuyreq',
                JSON.stringify(this.apinamerq)
              );

              if (
                this.myFormPaySummary.value.paymentmethodFormControl ==
                  'MP001' ||
                this.myFormPaySummary.value.paymentmethodFormControl ==
                  'Master' ||
                this.myFormPaySummary.value.paymentmethodFormControl == 'VISA'
              ) {
                this.getSycapaycontentReq.amount =
                  this.apinamerq.inputAPA.payment.amount;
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
                  this.apinamerq.inputAPA.payment.channelCode = 'MP002';
                } else {
                  this.getSycapaycontentReq.paymentMethodType = 3;
                  this.apinamerq.inputAPA.payment.channelCode = 'MP002';
                }

                this.getSycapaycontentReq.subscriptionProductType = 3;
                this.getSycapaycontentReq.productCode =
                  this.apinamerq.productCode;
                this.getSycapaycontentReq.serializeContents = JSON.stringify(
                  this.apinamerq
                );
                console.log(this.getSycapaycontentReq);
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
                  await this.quoteBuyServiceService.BuyApa(this.apinamerq)
                ).subscribe(async (data) => {
                  this.getPolicyContractNoResp = data;
                  if (this.getPolicyContractNoResp.apiStatus) {
                    // this.showTopCenter('success', 'Success', 'DEVIS ACHAT SUCCÈS' );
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
