import {
  AfterViewInit,
  Component,
  Input,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter } from "@angular/material/core";
import { MatDialog } from "@angular/material/dialog";

import { QuoteMngquoteBuySuccessmsgComponent } from "../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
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
  SycapaycontentDTO,
  SycapayDetails,
  GetSycapaycontentResp,
  GetSycapaycontentAutoNonLifeReq,
  GetSycapaycontentAoutoNonLifReq,
} from "&app/agent-modules/models/subscriptionDS";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { DatePipeTransformService } from "&app/@core/services/datePipe-transform-service";
import { isOnLinePayment } from "&app/@core/utils/onLinePayment";
import { DatePipe, CurrencyPipe } from "@angular/common";
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { SecapayPaymentAutoStrategy } from "&app/@core/utils/secapay-payment-auto-strategy";

@Component({
  selector: "app-quote-mngquote-buy-auto-paysummary",
  templateUrl: "./quote-mngquote-buy-auto-paysummary.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-paysummary.component.scss"],
})
export class QuoteMngquoteBuyAutoPaysummaryComponent implements AfterViewInit {
  @Input() quoteAutoSteperForms: FormGroup;
  @Input() viewAutoQuoteResp: ViewAutoQuoteResp;
  @Input() customerDetails: CustomerDS;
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
  getPolicyContractnoautoNonLifeReq: GetSycapaycontentAutoNonLifeReq;
  getPolicyContractNoResp: GetPolicyContractNoResp;

  agentDetails: UserModule;
  viewLifeQuotesReq: ViewLifeQuotesReq = {
    quoteid: "",
    customerid: "",
    customerEmail: "",
    agentcode: "",
  };

  errors: Errors = {
    errorrCode: "",
    actualError: "",
    errorrTitle: "",
    errorrMessage: "",
  };
  getSycapaycontentReq: SycapaycontentDTO;
  sycapayDetails: SycapayDetails;
  getSycapaycontentResp: GetSycapaycontentResp;

  productcode: string;
  quoteid: string;
  productcodeToNumber: number;
  paymentmethods = PAYMENT_METHODS;
  date: Date;

  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private dialog: MatDialog,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    private datePipeTransformService: DatePipeTransformService,
    private paymentContext: PaymentContext,
  ) {
    this.dateAdapter.setLocale("en-GB");
  }
  ngAfterViewInit(): void {
    this.agentDetails = this.userService.getUserInfos();
    this.quoteid = sessionStorage.getItem("quotid") || "";
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);

    this.date = new Date();
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  async handleSaveSubmited() {
    const { autopaySummaryForms } = this.quoteAutoSteperForms.value;
    // const customrId = sessionStorage.getItem("custmrid") || "";
    // this.customerReq.customerId = Number(customrId);

    // // this.getPolicyContractnoautoNonLifeReq =
    // //   this.quoteBuyService.g_GetbuyAutoreq() as GetSycapaycontentAutoNonLifeReq;

    // const paydate: Date = autopaySummaryForms.paymntFormControl;
    // this.payment.amount = this.viewAutoQuoteResp?.totalPayPremium;
    // this.payment.channelCode = autopaySummaryForms.paymentmethodFormControl;
    // this.payment.paymentID = autopaySummaryForms.reeciptidFormControl;
    // this.payment.status = "SUCCESS";
    // this.payment.date = this.datepipe.transform(paydate, "yyyy-MM-dd") || "";

    // if (this.productcodeToNumber === 500) {
    //   // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.payment =
    //   //   this.payment;
    //   // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.motorQuotationSelected.periodicity = 0;
    //   // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.motorQuotationSelected.annexeQuotationMotor.periodicity = 0;

    //   this.motorQuotationSelected.periodicity = 0;
    //   this.motorQuotationSelected.annexeQuotationMotor.periodicity = 0;
    // } else if (this.productcodeToNumber === 505) {
    //   // this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.payment =
    //   this.payment;
    // this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.motorcycleGuaranteeSelected.periodicity = 0;
    this.MotorcycleGuaranteeSelected.periodicity = 0;
    // }

    if (isOnLinePayment(autopaySummaryForms.paymentmethodFormControl)) {
      // this.getSycapaycontentReq.amount = this.payment.amount;
      // this.getSycapaycontentReq.customerEmail =
      //   this.getPolicyContractnoautoNonLifeReq.customerEmail;
      // this.getSycapaycontentReq.mobileNo =
      // autopaySummaryForms.phoneNoFormControl;

      // this.getSycapaycontentReq.subscriptionProductType = 3;
      // this.getSycapaycontentReq.productCode = this.productcode;
      console.log(
        "this.handleSycapaycontentData()",
        this.handleSycapaycontentData(),
      );

      console.log(
        "this.handleSycapaycontentData()",
        this.getPolicyContractnoautoNonLife(),
      );
      console.log("this.viewAutoQuoteResp", this.viewAutoQuoteResp);

      this.paymentContext.setPaymentStrategy(
        new SecapayPaymentAutoStrategy(this.quoteBuyService, this.dialog),
      );

      this.paymentContext.processPayment(this.getPolicyContractnoautoNonLife());
    } else {
      (
        await this.quoteBuyService.BuyAuto(
          this.getPolicyContractnoautoNonLife(),
        )
      ).subscribe(async (data) => {
        this.getPolicyContractNoResp = data;
        if (this.getPolicyContractNoResp.apiStatus) {
          this.dialog.open(QuoteMngquoteBuySuccessmsgComponent);
          sessionStorage.setItem(
            "policynum",
            this.getPolicyContractNoResp.contractNumber,
          );
        }
      });
    }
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

  handleSycapaycontentData(): GetSycapaycontentAoutoNonLifReq {
    const { autopaySummaryForms } = this.quoteAutoSteperForms.value;
    const amount = Number(autopaySummaryForms.amtFormControl);

    const sycapaycontentData: GetSycapaycontentAutoNonLifeReq = {
      customerEmail: this.customerDetails.emailId ?? "",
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
    const {
      autoSummaryForms,
      autopaySummaryForms,
      vehicleInfoForms,
      driverInfoForms,
    } = this.quoteAutoSteperForms.value;
    console.log(" vehicleInfoForms.fileUpload,", vehicleInfoForms.fileUpload);
    const files = [
      vehicleInfoForms.fileUpload,
      ...[driverInfoForms.fileNameGreyCard],
    ];
    const buypolicyDocuments: BuypolicyDocuments = {
      files: files,
      sign: autoSummaryForms.sign,
    };
    const datepay = this.datePipeTransformService.dateTransfom(
      autopaySummaryForms.paymntFormControl,
      "yyyy-MM-dd",
    );

    const amount = Number(autopaySummaryForms.amtFormControl);
    const effdateFormControl = this.datePipeTransformService.dateTransfom(
      autoSummaryForms.effdateFormControl,
      "yyyy-MM-dd",
    );
    const receivedDate = this.datePipeTransformService.dateTransfom(
      driverInfoForms.txtDateofobtainingno,
      "yyyy-MM-dd",
    );
    const driving: Driving = {
      categorieDriving: driverInfoForms.ddnCategoryno ?? "",
      contact: driverInfoForms.txtContact ?? "",
      firstNameUserLicence: driverInfoForms.txtFirstname ?? "",
      lastNameUserLicence: driverInfoForms.txtLastname ?? "",
      numberLicence: driverInfoForms.txtNumberno ?? "",
      palceReceived: driverInfoForms.ddnPlaceofobtainingno ?? "",
      receivedDate: receivedDate ?? "",
    };

    const paymentValue = {
      paymentID: autopaySummaryForms.reeciptidFormControl ?? "",
      amount: amount,
      date: datepay,
      status: "SUCCESS",
      channelCode: autopaySummaryForms.paymentmethodFormControl,
    };

    const annexeQuotationMotor = this.viewAutoQuoteResp.inputsMotor;
    this.motorQuotationSelected.annexeQuotationMotor = {
      profession: annexeQuotationMotor.profession,
      motorPower: annexeQuotationMotor.motorPower,
      energy: annexeQuotationMotor.energie ?? "",
      dmc: annexeQuotationMotor.dmc,
      valeurNeuve: annexeQuotationMotor.valeurNeuve,
      valeurVenale: annexeQuotationMotor.valeurVenale,
      numberSeats: annexeQuotationMotor.numberSeats.toString(),
      bonus: "",
      redComm: "",
      periodicity: annexeQuotationMotor.periodicity,
      motorType: null,
      categorie: "",
      nbrFormule: "",
      cotationNumber: "",
    };
    paymentValue;
    const inputMotorSubscription: InputMotorSubscriptionObj = {
      registration: autoSummaryForms.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms.ddnMake ?? "",
      modelVehicle: autoSummaryForms.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails?.emailId ?? "",
      payment: paymentValue,
      motorQuotationSelected: this.motorQuotationSelected,
      subscriptionType: 3,
      driving: driving,
      sign: autoSummaryForms.sign ?? "",
      codeAgent: autoSummaryForms.agentFormControl ?? "",
    };

    const inputMotorcycleSubscription = {
      registration: autoSummaryForms.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms.ddnMake ?? "",
      modelVehicle: autoSummaryForms.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails?.emailId ?? "",
      payment: paymentValue,
      motorcycleGuaranteeSelected: this.MotorcycleGuaranteeSelected,
      subscriptionType: 3,
      sign: autoSummaryForms.sign ?? "",
      codeAgent: autoSummaryForms.agentFormControl ?? "",
    };

    const policyContractnoAutoData: GetPolicyContractnoautoNonLifeReq = {
      customerEmail: this.customerDetails?.emailId ?? "",
      productCode: this.productcode,
      subscriptionProductType: 3,
      buypolicyDocuments: buypolicyDocuments,
      inputMotorSubscriptionObj: inputMotorSubscription,
      quoteid: this.quoteid,
      inputMotorcycleSubscriptionObj: inputMotorcycleSubscription,
    };

    return policyContractnoAutoData;
  }
}
