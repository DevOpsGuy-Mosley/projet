import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
import { DateAdapter } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';

import { QuoteMngquoteBuySuccessmsgComponent } from '../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component';
import { DlgCommonPaymentComponent } from '&app/agent-modules/dlg-common-payment/dlg-common-payment.component';
import { CustomerReq, CustomerDS } from '&app/agent-modules/models/CustomerDS';
import {
  InfoQuotationMotor,
  OfferMotor,
  DevisMotorcycle,
  UnderwriterMotor,
  Motorcyclequotation,
  ViewAutoQuoteResp,
} from '&app/agent-modules/models/NonLifeQuoteDs';
import { ViewLifeQuotesReq } from '&app/agent-modules/models/QuotesDS';
import { Errors } from '&app/agent-modules/models/commonDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { QuoteServiceService } from '&app/agent-modules/services/quote-service.service';
import {
  Payment,
  Driving,
  InputMotorcycleSubscriptionObj,
  InputMotorSubscriptionObj,
  BuypolicyDocuments,
  GetPolicyContractnoautoNonLifeReq,
  GetPolicyContractNoResp,
  GetSycapaycontentReq,
  SubscriptionProductType,
  SycapayHtmlDetealis,
  GetSycapaycontentResp,
} from '&app/agent-modules/models/subscriptionDS';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-quote-mngquote-buy-auto-paysummary',
  templateUrl: './quote-mngquote-buy-auto-paysummary.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-paysummary.component.scss'],
})
export class QuoteMngquoteBuyAutoPaysummaryComponent implements OnInit {
  minDate: Date;
  hideRequired = 'true';

  customerReq: CustomerReq = {
    customerId: 0,
  };

  customerDS: CustomerDS = {
    customerID: 0,
    title: '',
    firstName: '',
    lastName: '',
    emailId: '',
    phoneNumber: '',
    pushMessageIdentifier: '',
    adminComment: '',
    applanguage: '',
    dob: '',
    diapazonID: '',
    oSvrson: '',
  };

  annexeQuotationMotor: InfoQuotationMotor = {
    profession: '',
    motorPower: '',
    energy: '',
    dmc: '',
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: '',
    bonus: '',
    redComm: '',
    periodicity: 0,
    motorType: 0,
    categorie: '',
    nbrFormule: '',
    cotationNumber: '',
  };
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: '',
  };
  driving: Driving = {
    categorieDriving: '',
    contact: '',
    firstNameUserLicence: '',
    lastNameUserLicence: '',
    numberLicence: '',
    palceReceived: '',
    receivedDate: '',
  };
  offer: OfferMotor = {
    formules: [],
  };
  annexeQuotationMotorcycle: DevisMotorcycle = {
    bonus: '',
    cylinder: '',
    profession: '',
    redComm: '',
  };
  motorQuotationSelected: UnderwriterMotor = {
    periodicity: 0,
    annexeQuotationMotor: this.annexeQuotationMotor,
    offer: this.offer,
    accessory: [],
  };
  MotorcycleGuaranteeSelected: Motorcyclequotation = {
    garantie2roues: [],
    annexeQuotationMotorcycle: this.annexeQuotationMotorcycle,
    formula: '',
    typeClient: '',
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: '',
    nombreMois: '',
    primeRC: 0,
    periodicity: 0,
  };
  InputMotorcycleSubscriptionObj: InputMotorcycleSubscriptionObj = {
    registration: '',
    markVehicle: '',
    modelVehicle: '',
    dateEffective: '',
    email: '',
    payment: this.payment,
    motorcycleGuaranteeSelected: this.MotorcycleGuaranteeSelected,
    subscriptionType: 0,
    codeAgent: '',
    sign: '',
  };
  inputMotorSubscriptionObj: InputMotorSubscriptionObj = {
    registration: '',
    markVehicle: '',
    modelVehicle: '',
    dateEffective: '',
    email: '',
    payment: this.payment,
    motorQuotationSelected: this.motorQuotationSelected,
    subscriptionType: 0,
    codeAgent: '',
    driving: this.driving,
    sign: '',
  };
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: '',
  };
  getPolicyContractnoautoNonLifeReq: GetPolicyContractnoautoNonLifeReq = {
    quoteid: '',
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputMotorSubscriptionObj: this.inputMotorSubscriptionObj,
    inputMotorcycleSubscriptionObj: this.InputMotorcycleSubscriptionObj,
  };
  getPolicyContractNoResp: GetPolicyContractNoResp;

  agentDetails: UserModels
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: '',
    customerid: '',
    customerEmail: '',
    agentcode: '',
  };
  viewAutoQuoteResp: ViewAutoQuoteResp;
  errors: Errors = {
    errorrCode: '',
    actualError: '',
    errorrTitle: '',
    errorrMessage: '',
  };
  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: '',
    productCode: '',
    serializeContents: '',
    amount: 0,
    mobileNo: '',
    subscriptionProductType: SubscriptionProductType.Motor,
    paymentMethodType: 0,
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
  productcode: any;
  myFormPaySummary = this.formBuilder.group({
    offernameFormControl: new FormControl({ value: '', disabled: true }),
    amtFormControl: new FormControl({ value: '', disabled: true }),
    memfeeFormControl: new FormControl({ value: '', disabled: true }),
    totamtFormControl: new FormControl({ value: '', disabled: true }),
    agencycodeFormControl: new FormControl('', [Validators.required]),
    reeciptidFormControl: new FormControl('', [Validators.required]),
    paymntFormControl: new FormControl('', [Validators.required]),
    paymentmethodFormControl: new FormControl('', [Validators.required]),
    phoneNoFormControl: new FormControl('', [Validators.required]),
  });

  date: any;
  constructor(
    private formBuilder: FormBuilder,
    private quoteBuyService: QuoteBuyServiceService,
    private datepipe: DatePipe,
    private dialog: MatDialog,
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private jwtService: JwtService,
    private cookieService: CookieService
  ) {
    this.dateAdapter.setLocale('en-GB');
  }

  ngOnInit() {
    this.agentDetails = JSON.parse(this.cookieService.get('CURRENT_USER'))
    this.date = new Date();
    this.myFormPaySummary.patchValue({
      paymntFormControl: this.date,
    });
    this.viewAutoQuoteResp = this.quoteservice.getAutoQuoteDetails();

    if (this.viewAutoQuoteResp.totalPayPremium) {
      this.myFormPaySummary.patchValue(
        {
          amtFormControl: this.currencypipe.transform(
            this.viewAutoQuoteResp.totalPayPremium
              .toString()
              .replace(/\D/g, '')
              .replace(/^ +/, ''),
            'CAD',
            '',
            '1.0-0',
            'fr'
          ),
          totamtFormControl: this.currencypipe.transform(
            this.viewAutoQuoteResp.totalPayPremium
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
      // amtFormControl: this.viewAutoQuoteResp.totalPayPremium,
      memfeeFormControl: 0,
      // totamtFormControl: this.viewAutoQuoteResp.totalPayPremium,
      agencycodeFormControl: this.agentDetails.codeAgency,
    });
  }

  async Submit() {
    let customrId = sessionStorage.getItem('custmrid') || '';
    let quoteid = sessionStorage.getItem('quotid') || '';
    this.customerReq.customerId = Number(customrId);

    this.getPolicyContractnoautoNonLifeReq =
      this.quoteBuyService.g_GetbuyAutoreq();

    this.productcode = sessionStorage.getItem('prodtcode') || '';

    let paydate: Date = this.myFormPaySummary.value.paymntFormControl;
    this.payment.amount = this.viewAutoQuoteResp.totalPayPremium;
    this.payment.channelCode =
      this.myFormPaySummary.value.paymentmethodFormControl;
    this.payment.paymentID = this.myFormPaySummary.value.reeciptidFormControl;
    this.payment.status = 'SUCCESS';
    this.payment.date = this.datepipe.transform(paydate, 'yyyy-MM-dd') || '';

    if (this.productcode == 500) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.payment =
        this.payment;
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.motorQuotationSelected.periodicity = 0;
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.motorQuotationSelected.annexeQuotationMotor.periodicity = 0;
    } else if (this.productcode == 505) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.payment =
        this.payment;
      this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.motorcycleGuaranteeSelected.periodicity = 0;
    }

    this.quoteBuyService.g_SetbuyAutoreq(
      this.getPolicyContractnoautoNonLifeReq
    );
    if (
      this.myFormPaySummary.value.paymentmethodFormControl == 'MP001' ||
      this.myFormPaySummary.value.paymentmethodFormControl == 'Master' ||
      this.myFormPaySummary.value.paymentmethodFormControl == 'VISA'
    ) {
      this.getSycapaycontentReq.amount = this.payment.amount;
      this.getSycapaycontentReq.customerEmail =
        this.getPolicyContractnoautoNonLifeReq.customerEmail;
      this.getSycapaycontentReq.mobileNo =
        this.myFormPaySummary.value.phoneNoFormControl;

      if (this.myFormPaySummary.value.paymentmethodFormControl == 'MP001') {
        this.getSycapaycontentReq.paymentMethodType = 0;
      } else if (
        this.myFormPaySummary.value.paymentmethodFormControl == 'VISA'
      ) {
        this.getSycapaycontentReq.paymentMethodType = 2;
        this.payment.channelCode = 'MP002';
      } else {
        this.getSycapaycontentReq.paymentMethodType = 3;
        this.payment.channelCode = 'MP002';
      }
      if (this.productcode == 500) {
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.payment =
          this.payment;
      } else if (this.productcode == 505) {
        this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.payment =
          this.payment;
      }

      this.getSycapaycontentReq.subscriptionProductType = 3;
      this.getSycapaycontentReq.productCode = this.productcode.productCode;
      this.getSycapaycontentReq.serializeContents = JSON.stringify(
        this.getPolicyContractnoautoNonLifeReq
      );
      (
        await this.quoteBuyService.GetSycapaycontent(this.getSycapaycontentReq)
      ).subscribe(async (data) => {
        this.getSycapaycontentResp = data;
        if (this.getSycapaycontentResp.apiStatus) {
          this.quoteBuyService.setSycapaycontentRespValue(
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
        await this.quoteBuyService.BuyAuto(
          this.getPolicyContractnoautoNonLifeReq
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
}
