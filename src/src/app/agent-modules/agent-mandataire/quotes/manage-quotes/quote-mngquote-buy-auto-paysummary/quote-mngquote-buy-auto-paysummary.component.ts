import {
  AfterViewInit,
  Component,
  Inject,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
<<<<<<< HEAD:src/src/app/agent-modules/agent-mandataire/quotes/manage-quotes/quote-mngquote-buy-auto-paysummary/quote-mngquote-buy-auto-paysummary.component.ts
=======
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
>>>>>>> a1d6890c (refactor(update-to-15): updated angular 14 to 15):src/src/app/agent-modules/qoutes/manage-quotes/quote-mngquote-buy-auto-paysummary/quote-mngquote-buy-auto-paysummary.component.ts

import { QuoteMngquoteBuySuccessmsgComponent } from "../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import { CustomerReq, CustomerDS } from "&app/agent-modules/models/CustomerDS";
import {
  InfoQuotationMotor,
  OfferMotor,
  DevisMotorcycle,
  UnderwriterMotor,
  Motorcyclequotation,
  ViewAutoQuoteResp,
  ViewMotorcycleQuoteResp,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import { ViewLifeQuotesReq } from "&app/agent-modules/models/QuotesDS";
import { Errors } from "&app/agent-modules/models/commonDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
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
import { PAYMENT_METHODS } from "&app/@shares/constants";
import { PaymentContext } from "&app/@core/utils/payment-context";
import { SecapayPaymentAutoStrategy } from "&app/@core/utils/secapay-payment-auto-strategy";
import { EncryptionService } from "&app/@core/services/encryption/encryption.service";
import { ActivatedRoute } from "@angular/router";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { ProductCode } from "&app/agent-modules/models";
import { DialogService } from "&app/@shares/services/dialog/dialog.service";

@Component({
  selector: "app-quote-mngquote-buy-auto-paysummary",
  templateUrl: "./quote-mngquote-buy-auto-paysummary.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-paysummary.component.scss"],
})
export class QuoteMngquoteBuyAutoPaysummaryComponent implements AfterViewInit {
  @Input() quoteAutoSteperForms: FormGroup;
  @Input() viewAutoQuoteResp: ViewAutoQuoteResp;
  @Input() customerDetails: CustomerDS;
  @Input() productCode: string;
  @Input() viewMotorcycleQuoteResp: ViewMotorcycleQuoteResp;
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
  quoteSelectedId = "";
  isSubmitedLoading = false;
  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private _dialogService: DialogService,
    private dateAdapter: DateAdapter<Date>,
    private userService: UserService,
    private route: ActivatedRoute,
    private datePipeTransformService: DatePipeTransformService,
    private paymentContext: PaymentContext,
    private encryptionService: EncryptionService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.dateAdapter.setLocale("en-GB");
    translateCalendar(this._locale, this._adapter);
  }

  ngAfterViewInit(): void {
    this.agentDetails = this.userService.getUserInfos();
    this.quoteid = sessionStorage.getItem("quotid") || "";
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productcodeToNumber = Number(this.productcode);

    this.quoteSelectedId = this.route?.snapshot?.paramMap?.get("quoteId") ?? "";

    this.date = new Date();
  }

  paymentMethodeTrackBy: TrackByFunction<{ value: string; label: string }> = (
    _,
    payementMethod,
  ) => payementMethod.value;

  async handleSaveSubmited() {
    const { autopaySummaryForms, driverInfoForms } =
      this.quoteAutoSteperForms.value;
    this.isSubmitedLoading = true;

    this.MotorcycleGuaranteeSelected.periodicity = 0;

    this.quoteBuyService.sycapayPaymentValueFrmForms = {
      totamt: autopaySummaryForms.totamtFormControl.replace(/\s/g, ""),
      montant: autopaySummaryForms.amtFormControl.replace(/\s/g, ""),
      customerID: this.customerDetails.customerID,
      telephone: autopaySummaryForms.phoneNoFormControl,
      quoteId: this.quoteSelectedId,
      emailpayeur: this.customerDetails.emailId,
      firstname: driverInfoForms.txtFirstname,
      lastname: driverInfoForms.txtLastname,
      productname: autopaySummaryForms.offernameFormControl,
      paymentMethodType: this.handlePaymentData().paymentMethodType as number,
      operatorfee: autopaySummaryForms.memfeeFormControl,
      membershipFee: autopaySummaryForms.memfeeFormControl,
      productType: Number(this.productCode) === 500 ? 1 : 2,
    };

    if (isOnLinePayment(autopaySummaryForms.paymentmethodFormControl)) {
      this.paymentContext.setPaymentStrategy(
        new SecapayPaymentAutoStrategy(
          this.quoteBuyService,
          this._dialogService,
          this.encryptionService,
        ),
      );

      this.paymentContext.processPayment(this.getPolicyContractnoautoNonLife());

      setTimeout(() => {
        this.isSubmitedLoading = false;
      }, 4000);
    } else {
      (
        await this.quoteBuyService.BuyAuto(
          this.getPolicyContractnoautoNonLife(),
        )
      ).subscribe(async (data) => {
        this.getPolicyContractNoResp = data;
        if (this.getPolicyContractNoResp.apiStatus) {
          this._dialogService.showDialog(QuoteMngquoteBuySuccessmsgComponent);
          sessionStorage.setItem(
            "policynum",
            this.getPolicyContractNoResp.contractNumber,
          );
        }
      });
    }
  }

  get phoneNoFormControlErrors() {
    const field = this.quoteAutoSteperForms
      ?.get("autopaySummaryForms")
      ?.get("phoneNoFormControl");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field.errors?.["pattern"]) {
        return "allow_only_number_warning";
      } else if (field.errors?.["minlength"]) {
        return "phone_number_warning";
      }
    }
    return;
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
      subscriptionProductType:
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ? 1 : 2,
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

    vehicleInfoForms.fileUpload.content =
      vehicleInfoForms.fileUpload?.content?.split(",")[1];

    driverInfoForms.fileNameGreyCard.content =
      driverInfoForms.fileNameGreyCard?.content?.split(",")[1];

    const files = [
      vehicleInfoForms.fileUpload,
      ...[driverInfoForms.fileNameGreyCard],
    ];
    const buypolicyDocuments: BuypolicyDocuments = {
      files: files,
      sign: autoSummaryForms.sign?.split(",")[1],
    };
    const datepay = this.datePipeTransformService.dateTransfom(
      autopaySummaryForms.paymntFormControl,
      "yyyy-MM-dd",
    );

    const amount = Number(
      autopaySummaryForms.amtFormControl.replace(/\s/g, ""),
    );
    const effdateFormControl = this.datePipeTransformService.dateTransfom(
      autoSummaryForms.effdateFormControl,
      "yyyy-MM-dd",
    );
    const receivedDate = this.datePipeTransformService.dateTransfom(
      driverInfoForms?.txtDateofobtainingno,
      "yyyy-MM-dd",
    );
    const driving: Driving = {
      categorieDriving: driverInfoForms?.ddnCategoryno ?? "",
      contact: driverInfoForms?.txtContact ?? "",
      firstNameUserLicence: driverInfoForms?.txtFirstname ?? "",
      lastNameUserLicence: driverInfoForms?.txtLastname ?? "",
      numberLicence: driverInfoForms?.txtNumberno ?? "",
      palceReceived: driverInfoForms?.ddnPlaceofobtainingno ?? "",
      receivedDate: receivedDate ?? "",
    };

    const paymentValue = {
      paymentID: autopaySummaryForms?.reeciptidFormControl ?? "",
      amount: amount,
      date: datepay,
      status: "SUCCESS",
      channelCode: autopaySummaryForms?.paymentmethodFormControl,
    };

    const annexeQuotationMotor = this.viewAutoQuoteResp?.inputsMotor;

    const motorType = annexeQuotationMotor?.legalQuality === "PHYSIQUE" ? 0 : 1;

    const annexeQuotationMotorcycle =
      this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj
        ?.motorcyclequotationObj?.annexeQuotationMotorcycle;

    const motorcyclequotationObj =
      this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj
        ?.motorcyclequotationObj;
    this.motorQuotationSelected.annexeQuotationMotor = {
      profession:
        annexeQuotationMotor?.profession ??
        annexeQuotationMotorcycle?.profession,
      motorPower: annexeQuotationMotor?.motorPower ?? "",
      energy: annexeQuotationMotor?.energie ?? "",
      dmc: annexeQuotationMotor?.dmc ?? "",
      valeurNeuve: annexeQuotationMotor?.valeurNeuve ?? 0,
      valeurVenale: annexeQuotationMotor?.valeurVenale ?? 0,
      numberSeats: annexeQuotationMotor?.numberSeats.toString() ?? "",
      bonus: annexeQuotationMotorcycle?.bonus ?? "",
      redComm: annexeQuotationMotorcycle?.redComm ?? "",
      periodicity:
        this.viewAutoQuoteResp?.inputsMotor?.periodicity ??
        motorcyclequotationObj?.periodicity,
      motorType: motorType,
      categorie: "",
      nbrFormule: "",
      cotationNumber:
        this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj
          ?.motorcyclequotationObj?.cotationNumber ?? "",
    };

    paymentValue;

    delete this.motorQuotationSelected?.accessory;
    this.motorQuotationSelected.periodicity =
      this.viewAutoQuoteResp?.inputsMotor?.periodicity;

    this.motorQuotationSelected.annexeQuotationMotor.periodicity =
      this.viewAutoQuoteResp?.inputsMotor?.periodicity;

    const inputMotorSubscription: InputMotorSubscriptionObj = {
      registration: autoSummaryForms?.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms?.ddnMake ?? "",
      modelVehicle: autoSummaryForms?.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails?.emailId ?? "",
      payment: paymentValue,
      motorQuotationSelected: this.motorQuotationSelected,
      subscriptionType:
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ? 1 : 2,
      driving: driving,
      sign: autoSummaryForms?.sign?.split(",")[1] ?? "",
      codeAgent: autoSummaryForms?.agentFormControl ?? "",
    };

    const inputMotorcycleSubscription = {
      registration: autoSummaryForms?.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms?.ddnMake ?? "",
      modelVehicle: autoSummaryForms?.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails?.emailId ?? "",
      payment: paymentValue,
      motorcycleGuaranteeSelected: this.MotorcycleGuaranteeSelected,
      subscriptionType:
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ? 1 : 2,
      sign: autoSummaryForms?.sign?.split(",")[1] ?? "",
      codeAgent: autoSummaryForms?.agentFormControl ?? "",
    };

    const policyContractnoAutoData: GetPolicyContractnoautoNonLifeReq = {
      customerEmail: this.customerDetails?.emailId ?? "",
      productCode: this.productcode,
      LifeSubscriptionRequest: "",
      subscriptionProductType:
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ? 1 : 2,
      buypolicyDocuments: buypolicyDocuments,
      inputMotorSubscriptionObj: inputMotorSubscription,
      quoteid: this.quoteid,
      inputMotorcycleSubscriptionObj: inputMotorcycleSubscription,
    };

    return policyContractnoAutoData;
  }
}
