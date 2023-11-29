import { CurrencyPipe, DatePipe } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";

import { QuoteMngquoteBuySuccessmsgComponent } from "../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { DlgCommonPaymentComponent } from "&app/agent-modules/dlg-common-payment/dlg-common-payment.component";
import {
  CustomerReq,
  CustomerDS,
  CustomerResp,
} from "&app/agent-modules/models/CustomerDS";
import {
  InfoQuotationMotor,
  OfferMotor,
  DevisMotorcycle,
  UnderwriterMotor,
  Motorcyclequotation,
  ViewAutoQuoteResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { ViewLifeQuotesReq } from "&app/agent-modules/models/QuotesDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { QuoteServiceService } from "&app/agent-modules/services/quote-service.service";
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
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";

@Component({
  selector: "app-quote-mngquote-buy-auto-paysummary",
  templateUrl: "./quote-mngquote-buy-auto-paysummary.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-paysummary.component.scss"],
})
export class QuoteMngquoteBuyAutoPaysummaryComponent implements OnInit {
  @Input() quoteAutoSteperForms: FormGroup;

  minDate: Date;
  hideRequired = "true";

  customerReq: CustomerReq = {
    customerId: 0,
  };

  customerDS: CustomerDS = {
    customerID: 0,
    title: "",
    firstName: "",
    lastName: "",
    emailId: "",
    phoneNumber: "",
    pushMessageIdentifier: "",
    adminComment: "",
    applanguage: "",
    dob: "",
    diapazonID: "",
    oSvrson: "",
  };

  annexeQuotationMotor: InfoQuotationMotor = {
    profession: "",
    motorPower: "",
    energy: "",
    dmc: "",
    valeurNeuve: 0,
    valeurVenale: 0,
    numberSeats: "",
    bonus: "",
    redComm: "",
    periodicity: 0,
    motorType: 0,
    categorie: "",
    nbrFormule: "",
    cotationNumber: "",
  };
  payment: Payment = {
    paymentID: "",
    amount: 0,
    date: "",
    status: "",
    channelCode: "",
  };
  driving: Driving = {
    categorieDriving: "",
    contact: "",
    firstNameUserLicence: "",
    lastNameUserLicence: "",
    numberLicence: "",
    palceReceived: "",
    receivedDate: "",
  };
  offer: OfferMotor = {
    formules: [],
  };
  annexeQuotationMotorcycle: DevisMotorcycle = {
    bonus: "",
    cylinder: "",
    profession: "",
    redComm: "",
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
    formula: "",
    typeClient: "",
    premiumAnnualHT: 0,
    feesAccessory: 0,
    contributingAccessory: 0,
    taxes: 0,
    totalPremium: 0,
    amountFGA: 0,
    premiumTotalPayer: 0,
    cotationNumber: "",
    nombreMois: "",
    primeRC: 0,
    periodicity: 0,
  };
  InputMotorcycleSubscriptionObj: InputMotorcycleSubscriptionObj = {
    registration: "",
    markVehicle: "",
    modelVehicle: "",
    dateEffective: "",
    email: "",
    payment: this.payment,
    motorcycleGuaranteeSelected: this.MotorcycleGuaranteeSelected,
    subscriptionType: 0,
    codeAgent: "",
    sign: "",
  };
  inputMotorSubscriptionObj: InputMotorSubscriptionObj = {
    registration: "",
    markVehicle: "",
    modelVehicle: "",
    dateEffective: "",
    email: "",
    payment: this.payment,
    motorQuotationSelected: this.motorQuotationSelected,
    subscriptionType: 0,
    codeAgent: "",
    driving: this.driving,
    sign: "",
  };
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: "",
  };
  getPolicyContractnoautoNonLifeReq: GetPolicyContractnoautoNonLifeReq = {
    quoteid: "",
    customerEmail: "",
    productCode: "",
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputMotorSubscriptionObj: this.inputMotorSubscriptionObj,
    inputMotorcycleSubscriptionObj: this.InputMotorcycleSubscriptionObj,
  };
  getPolicyContractNoResp: GetPolicyContractNoResp;

  agentDetails: UserModule;
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };
  viewAutoQuoteResp: ViewAutoQuoteResp;
  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  getSycapaycontentReq: GetSycapaycontentReq = {
    customerEmail: "",
    productCode: "",
    serializeContents: "",
    amount: 0,
    mobileNo: "",
    subscriptionProductType: SubscriptionProductType.Motor,
    paymentMethodType: 0,
  };
  sycapayHtmlDetealis: SycapayHtmlDetealis = {
    url: "",
    amount: "",
    token: "",
    sucessurl: "",
    failureurl: "",
    telephonno: "",
    lastname: "",
    firstname: "",
    numcommande: "",
    marchandid: "",
    email: "",
  };
  getSycapaycontentResp: GetSycapaycontentResp = {
    token: "",
    apiStatus: false,
    apiErrorDtls: this.errors,
    htmlDetealis: this.sycapayHtmlDetealis,
  };
  customerDetails: CustomerResp;
  productcode: string;
  quoteid: string;
  productcodeToNumber: number;

  date: any;
  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private datepipe: DatePipe,
    private dialog: MatDialog,
    private quoteservice: QuoteServiceService,
    private currencypipe: CurrencyPipe,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    private datePipeTransformService: DatePipeTransformService
  ) {
    this.dateAdapter.setLocale("en-GB");
  }

  ngOnInit() {
    this.agentDetails = this.userService.getUserInfos();
    this.quoteid = sessionStorage.getItem("quotid") || "";
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);
    if (localStorage.getItem("CUSTOMER_DETAILS")) {
      this.customerDetails = JSON.parse(
        localStorage.getItem("CUSTOMER_DETAILS")!
      );
    }
    this.date = new Date();
    this.quoteAutoSteperForms.get("autopaySummaryForms")?.patchValue({
      paymntFormControl: this.date,
    });
    this.viewAutoQuoteResp = this.quoteservice.getAutoQuoteDetails()!;

    if (this.viewAutoQuoteResp?.totalPayPremium) {
      this.quoteAutoSteperForms.get("autopaySummaryForms")?.patchValue(
        {
          amtFormControl: this.currencypipe.transform(
            this.viewAutoQuoteResp?.totalPayPremium
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr"
          ),
          totamtFormControl: this.currencypipe.transform(
            this.viewAutoQuoteResp?.totalPayPremium
              .toString()
              .replace(/\D/g, "")
              .replace(/^ +/, ""),
            "CAD",
            "",
            "1.0-0",
            "fr"
          ),
        },
        { emitEvent: false }
      );
    }

    this.quoteAutoSteperForms.get("autopaySummaryForms")?.patchValue({
      offernameFormControl: sessionStorage.getItem("pdtname") || "",
      memfeeFormControl: 0,
    });
  }

  async handleSaveSubmited() {
    const { autopaySummaryForms } = this.quoteAutoSteperForms.value;
    const customrId = sessionStorage.getItem("custmrid") || "";
    this.customerReq.customerId = Number(customrId);

    this.getPolicyContractnoautoNonLifeReq =
      this.quoteBuyService.g_GetbuyAutoreq()!;

    const paydate: Date = autopaySummaryForms.paymntFormControl;
    this.payment.amount = this.viewAutoQuoteResp?.totalPayPremium;
    this.payment.channelCode = autopaySummaryForms.paymentmethodFormControl;
    this.payment.paymentID = autopaySummaryForms.reeciptidFormControl;
    this.payment.status = "SUCCESS";
    this.payment.date = this.datepipe.transform(paydate, "yyyy-MM-dd") || "";

    if (this.productcodeToNumber === 500) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.payment =
        this.payment;
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.motorQuotationSelected.periodicity = 0;
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.motorQuotationSelected.annexeQuotationMotor.periodicity = 0;

      this.motorQuotationSelected.periodicity = 0;
      this.motorQuotationSelected.annexeQuotationMotor.periodicity = 0;
    } else if (this.productcodeToNumber === 505) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.payment =
        this.payment;
      this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.motorcycleGuaranteeSelected.periodicity = 0;
      this.MotorcycleGuaranteeSelected.periodicity = 0;
    }

    this.quoteBuyService.g_SetbuyAutoreq(
      this.getPolicyContractnoautoNonLifeReq
    );

    if (
      this.isElectronicPayment(autopaySummaryForms.paymentmethodFormControl)
    ) {
      this.getSycapaycontentReq.amount = this.payment.amount;
      this.getSycapaycontentReq.customerEmail =
        this.getPolicyContractnoautoNonLifeReq.customerEmail;
      this.getSycapaycontentReq.mobileNo =
        autopaySummaryForms.phoneNoFormControl;

      if (this.productcodeToNumber === 500) {
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.payment =
          this.payment;
      } else if (this.productcodeToNumber === 505) {
        this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.payment =
          this.payment;
      }

      this.getSycapaycontentReq.subscriptionProductType = 3;
      this.getSycapaycontentReq.productCode = this.productcode;
      this.getSycapaycontentReq.serializeContents = JSON.stringify(
        this.getPolicyContractnoautoNonLifeReq
      );
      (
        await this.quoteBuyService.GetSycapaycontent(
          this.handleSycapaycontentData()
        )
      ).subscribe(async data => {
        this.getSycapaycontentResp = data;
        if (this.getSycapaycontentResp.apiStatus) {
          this.quoteBuyService.setSycapaycontentRespValue(
            this.getSycapaycontentResp
          );
          this.dialog.open(DlgCommonPaymentComponent, {
            height: "60%",
            width: "60%",
          });
        }
      });
    } else {
      (
        await this.quoteBuyService.BuyAuto(
          this.getPolicyContractnoautoNonLife()
        )
      ).subscribe(async data => {
        this.getPolicyContractNoResp = data;
        if (this.getPolicyContractNoResp.apiStatus) {
          this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);
          sessionStorage.setItem(
            "policynum",
            this.getPolicyContractNoResp.contractNumber
          );
        }
      });
    }
  }

  isElectronicPayment(paymentMethod: string): boolean {
    const electronicPaymentMethods: string[] = ["MP001", "Master", "VISA"];
    return electronicPaymentMethods.includes(paymentMethod);
  }

  handlePaymentData(): { paymentMethodType: number; channelCode: string } {
    const { autopaySummaryForms } = this.quoteAutoSteperForms.value;

    const paymentMethodMap: {
      [key: string]: { paymentMethodType: number; channelCode: string };
    } = {
      MP001: { paymentMethodType: 0, channelCode: "MP001" },
      VISA: { paymentMethodType: 2, channelCode: "MP002" },
    };

    const defaultPaymentData = { paymentMethodType: 3, channelCode: "MP002" };

    const paymentData =
      paymentMethodMap[autopaySummaryForms.paymentmethodFormControl] ||
      defaultPaymentData;
    return paymentData;
  }

  handleSycapaycontentData() {
    const { autopaySummaryForms } = this.quoteAutoSteperForms.value;
    const amount = Number(autopaySummaryForms.amtFormControl);

    const sycapaycontentData: GetSycapaycontentReq = {
      customerEmail: this.customerDetails.customerdetails.emailId ?? "",
      productCode: this.productcode,
      serializeContents: this.getPolicyContractnoautoNonLife(),
      amount: amount ?? 0,
      mobileNo: autopaySummaryForms.phoneNoFormControl ?? "",
      subscriptionProductType: 3,
      paymentMethodType: this.handlePaymentData().paymentMethodType,
    };
    return sycapaycontentData;
  }

  getPolicyContractnoautoNonLife(): GetPolicyContractnoautoNonLifeReq {
    const { autoSummaryForms, paySummaryForms } =
      this.quoteAutoSteperForms.value;
    const buypolicyDocuments: BuypolicyDocuments = {
      files: [autoSummaryForms.uploaddoc],
      sign: autoSummaryForms.sign,
    };
    const datepay = this.datePipeTransformService.dateTransfom(
      paySummaryForms.paymntFormControl,
      "yyyy-MM-dd"
    );

    const amount = Number(paySummaryForms.amtFormControl);
    const effdateFormControl = this.datePipeTransformService.dateTransfom(
      paySummaryForms.effdateFormControl,
      "yyyy-MM-dd"
    );

    const paymentValue = {
      paymentID: paySummaryForms.reeciptidFormControl ?? "",
      amount: amount,
      date: datepay,
      status: "SUCCESS",
      channelCode: paySummaryForms.paymentmethodFormControl,
    };
    paymentValue;
    const inputMotorSubscription: InputMotorSubscriptionObj = {
      registration: autoSummaryForms.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms.ddnMake ?? "",
      modelVehicle: autoSummaryForms.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails.customerdetails.emailId ?? "",
      payment: paymentValue,
      motorQuotationSelected: this.motorQuotationSelected,
      subscriptionType: 3,
      driving: this.driving,
      sign: autoSummaryForms.sign ?? "",
      codeAgent: autoSummaryForms.agentFormControl ?? "",
    };

    const inputMotorcycleSubscription = {
      registration: autoSummaryForms.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms.ddnMake ?? "",
      modelVehicle: autoSummaryForms.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails.customerdetails.emailId ?? "",
      payment: paymentValue,
      motorcycleGuaranteeSelected: this.MotorcycleGuaranteeSelected,
      subscriptionType: 3,
      sign: autoSummaryForms.sign ?? "",
      codeAgent: autoSummaryForms.agentFormControl ?? "",
    };

    const policyContractnoApaData: GetPolicyContractnoautoNonLifeReq = {
      customerEmail: this.customerDetails.customerdetails.emailId ?? "",
      productCode: this.productcode,
      subscriptionProductType: 3,
      buypolicyDocuments: buypolicyDocuments,
      inputMotorSubscriptionObj: inputMotorSubscription,
      quoteid: this.quoteid,
      inputMotorcycleSubscriptionObj: inputMotorcycleSubscription,
    };

    return policyContractnoApaData;
  }
}
