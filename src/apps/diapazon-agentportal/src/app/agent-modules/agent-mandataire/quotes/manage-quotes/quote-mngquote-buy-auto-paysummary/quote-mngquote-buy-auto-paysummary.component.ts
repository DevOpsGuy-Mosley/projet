import {
  AfterViewInit,
  Component,
  Inject,
  Input,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

import { QuoteMngquoteBuySuccessmsgComponent } from "../quote-mngquote-buy-successmsg/quote-mngquote-buy-successmsg.component";
import {
  CustomerReq,
  CustomerDS,
  CustomerDetailsByIdDiapazonData,
} from "&app/agent-modules/models/CustomerDS";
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
  // Underwriter,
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
import { changeDateSeparator } from "&app/@core/utils/format-date";
import { DatePipe } from "@angular/common";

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
  @Input() customerDetailsByIdDiapazon: CustomerDetailsByIdDiapazonData;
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
    private datepipe: DatePipe,
    private userService: UserService,
    private route: ActivatedRoute,
    private datePipeTransformService: DatePipeTransformService,
    private paymentContext: PaymentContext<unknown>,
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
    _: any,
    payementMethod: { value: any },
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
      productType:
        Number(this.productCode) === 500 || ProductCode.NEW_FORMULARS_AUTOS
          ? 1
          : 2,
      numeroCotation:
        this.viewAutoQuoteResp?.infoQuotationMotor?.cotationNumber ?? "",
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
      ).subscribe(async (data: GetPolicyContractNoResp) => {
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
    return undefined;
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
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ||
        ProductCode.NEW_FORMULARS_AUTOS
          ? 1
          : 2,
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

    // Extract and process file content
    this.processFileContent(vehicleInfoForms, driverInfoForms);

    // Prepare documents
    const buypolicyDocuments = this.preparePolicyDocuments(
      autoSummaryForms,
      vehicleInfoForms,
      driverInfoForms,
    );

    // Transform dates
    const datepay = this.transformDate(autopaySummaryForms.paymntFormControl);
    const effdateFormControl = this.transformDate(
      autoSummaryForms.effdateFormControl,
    );
    const receivedDate = this.transformReceivedDate(
      driverInfoForms?.dateObtained,
    );

    // Prepare driving details
    const driving = this.prepareDrivingDetails(driverInfoForms, receivedDate);

    // Prepare payment details
    const paymentValue = this.preparePaymentDetails(
      autopaySummaryForms,
      datepay,
    );

    // Update motor quotation
    this.updateMotorQuotation();

    // Prepare underwriter details
    const underwriter = this.prepareUnderwriterDetails();

    // Prepare input data for motor subscription
    const inputMotorData = this.prepareInputMotorData(
      autoSummaryForms,
      effdateFormControl,
    );

    // Prepare motor subscription objects
    const inputMotorSubscription = this.prepareInputMotorSubscription(
      inputMotorData,
      paymentValue,
      driving,
    );
    const inputMotorcycleSubscription = this.prepareInputMotorcycleSubscription(
      inputMotorSubscription,
    );
    const inputMotorSubscriptionV3 = this.prepareInputMotorSubscriptionV3(
      inputMotorData,
      paymentValue,
      driving,
      underwriter,
    );

    // Construct final request object
    return this.constructPolicyContractRequest(
      buypolicyDocuments,
      inputMotorSubscription,
      inputMotorcycleSubscription,
      inputMotorSubscriptionV3,
    );
  }

  private processFileContent(
    vehicleInfoForms: any,
    driverInfoForms: any,
  ): void {
    const extractFileContent = (file: any): string | undefined =>
      file?.content?.split(",")[1];
    vehicleInfoForms.fileUpload.content = extractFileContent(
      vehicleInfoForms?.fileUpload,
    );
    driverInfoForms.fileNameGreyCard.content = extractFileContent(
      driverInfoForms.fileNameGreyCard,
    );
  }

  private preparePolicyDocuments(
    autoSummaryForms: any,
    vehicleInfoForms: any,
    driverInfoForms: any,
  ): BuypolicyDocuments {
    return {
      files: [vehicleInfoForms?.fileUpload, driverInfoForms.fileNameGreyCard],
      sign: autoSummaryForms.sign?.split(",")[1],
    };
  }

  private transformDate(date: Date): string {
    return this.datePipeTransformService.dateTransfom(date, "yyyy-MM-dd");
  }

  private transformReceivedDate(dateObtained: string): string {
    return changeDateSeparator(
      dateObtained ?? "",
      this.datepipe,
      "dd/MM/yyyy",
      "FR",
    );
  }

  private prepareDrivingDetails(
    driverInfoForms: any,
    receivedDate: string,
  ): Driving {
    return {
      categorieDriving: driverInfoForms?.licenseCategory ?? "",
      contact: driverInfoForms?.txtContact ?? "",
      firstNameUserLicence: driverInfoForms?.txtFirstname ?? "",
      lastNameUserLicence: driverInfoForms?.txtLastname ?? "",
      numberLicence: driverInfoForms?.licenseNumber ?? "",
      palceReceived: driverInfoForms?.obtainedPlace ?? "",
      receivedDate: receivedDate ?? "",
    };
  }

  private preparePaymentDetails(
    autopaySummaryForms: any,
    datepay: string,
  ): Payment {
    return {
      paymentID: autopaySummaryForms?.reeciptidFormControl ?? "",
      amount: Number(autopaySummaryForms.amtFormControl.replace(/\s/g, "")),
      date: datepay,
      status: "SUCCESS",
      channelCode: autopaySummaryForms?.paymentmethodFormControl,
    };
  }

  private updateMotorQuotation(): void {
    this.motorQuotationSelected.annexeQuotationMotor =
      this.getAnnexeQuotationMotor();
    delete this.motorQuotationSelected?.accessory;
    this.motorQuotationSelected.periodicity =
      this.viewAutoQuoteResp?.inputsMotor?.periodicity;
  }

  private prepareUnderwriterDetails(): any {
    return {
      address: this.customerDetailsByIdDiapazon?.address ?? "",
      birthdate: this.customerDetailsByIdDiapazon?.birthdate ?? "",
      birthplace: this.customerDetailsByIdDiapazon?.birthplace ?? "",
      email: this.customerDetailsByIdDiapazon?.email ?? "",
      employer: this.customerDetailsByIdDiapazon?.employer ?? "",
      firstname: this.customerDetailsByIdDiapazon?.firstname ?? "",
      gender: this.customerDetailsByIdDiapazon?.gender,
      idCardType: this.customerDetailsByIdDiapazon?.idCardType ?? "",
      idNumber: this.customerDetailsByIdDiapazon?.idNumber ?? "",
      lastname: this.customerDetailsByIdDiapazon?.lastname ?? "",
      phone: this.customerDetailsByIdDiapazon?.phone ?? "",
      postalAddress: this.customerDetailsByIdDiapazon?.postalAddress ?? "",
      profession: this.customerDetailsByIdDiapazon?.profession ?? "",
      rib: this.customerDetailsByIdDiapazon?.rib ?? "",
      structure: this.customerDetails?.structure ?? "",
      title: this.customerDetails?.title ?? "DEFAULT",
    };
  }

  private prepareInputMotorData(
    autoSummaryForms: any,
    effdateFormControl: string,
  ): any {
    return {
      registration: autoSummaryForms?.txtRegistrationno ?? "",
      markVehicle: autoSummaryForms?.ddnMake ?? "",
      modelVehicle: autoSummaryForms?.txtModel ?? "",
      dateEffective: effdateFormControl ?? "",
      email: this.customerDetails?.emailId ?? "",
      sign: autoSummaryForms.sign?.split(",")[1] ?? "",
      codeAgent: autoSummaryForms?.agentFormControl ?? "",
    };
  }

  private prepareInputMotorSubscription(
    inputMotorData: any,
    paymentValue: Payment,
    driving: Driving,
  ): InputMotorSubscriptionObj {
    return {
      ...inputMotorData,
      payment: paymentValue,
      motorQuotationSelected: this.motorQuotationSelected,
      subscriptionType:
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ||
        ProductCode.NEW_FORMULARS_AUTOS
          ? 1
          : 2,
      driving: driving,
    };
  }

  private prepareInputMotorcycleSubscription(
    inputMotorSubscription: InputMotorSubscriptionObj,
  ): any {
    return {
      ...inputMotorSubscription,
      motorcycleGuaranteeSelected:
        this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj
          ?.motorcyclequotationObj,
    };
  }

  private prepareInputMotorSubscriptionV3(
    inputMotorData: any,
    paymentValue: Payment,
    driving: Driving,
    underwriter: any,
  ): any {
    const cotationNumber =
      this.motorQuotationSelected.annexeQuotationMotor.cotationNumber;
    return {
      ...inputMotorData,
      refCotation: cotationNumber,
      indexFormule: this.viewAutoQuoteResp?.formulaCode,
      indexAssistance: this.viewAutoQuoteResp?.assistanceCode,
      subscriptionType: "AGENT",
      assure: underwriter,
      driving: driving,
      payment: paymentValue,
    };
  }

  private constructPolicyContractRequest(
    buypolicyDocuments: BuypolicyDocuments,
    inputMotorSubscription: InputMotorSubscriptionObj,
    inputMotorcycleSubscription: any,
    inputMotorSubscriptionV3: any,
  ): GetPolicyContractnoautoNonLifeReq {
    return {
      customerEmail: this.customerDetails?.emailId ?? "",
      productCode: this.productCode,
      LifeSubscriptionRequest: "",
      subscriptionProductType:
        Number(this.productCode) === ProductCode.AZ_ASSUR_AUTO ||
        ProductCode.NEW_FORMULARS_AUTOS
          ? 1
          : 2,
      buypolicyDocuments: buypolicyDocuments,
      inputMotorSubscriptionObj:
        Number(this.productCode) === 500 ? inputMotorSubscription : null,
      quoteid: this.quoteid,
      inputMotorcycleSubscriptionObj: inputMotorcycleSubscription,
      inputMotorSubscriptionV3:
        Number(this.productCode) === 600 || Number(this.productCode) === 0
          ? inputMotorSubscriptionV3
          : null,
    };
  }

  getAnnexeQuotationMotor() {
    const inputsMotor = this.viewAutoQuoteResp?.inputsMotor;
    const infoQuotationMotor = this.viewAutoQuoteResp?.infoQuotationMotor;
    const annexeQuotationMotor =
      inputsMotor?.profession && inputsMotor?.email
        ? inputsMotor
        : infoQuotationMotor;

    const annexeQuotationMotorcycle =
      this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj
        ?.motorcyclequotationObj?.annexeQuotationMotorcycle;

    const motorcyclequotationObj =
      this.viewMotorcycleQuoteResp?.saveMotorcycleQutationIbj
        ?.motorcyclequotationObj;

    const motorType = annexeQuotationMotor?.legalQuality === "PHYSIQUE" ? 0 : 1;

    const periodicity = this.viewMotorcycleQuoteResp
      ? motorcyclequotationObj?.periodicity
      : annexeQuotationMotor?.periodicity;

    return {
      profession: this.viewMotorcycleQuoteResp
        ? annexeQuotationMotorcycle?.profession
        : annexeQuotationMotor?.profession,
      motorPower: annexeQuotationMotor?.motorPower ?? "",
      energy: annexeQuotationMotor?.energie ?? annexeQuotationMotor?.energy,
      dmc: annexeQuotationMotor?.dmc ?? "",
      valeurNeuve: annexeQuotationMotor?.valeurNeuve ?? 0,
      valeurVenale: annexeQuotationMotor?.valeurVenale ?? 0,
      numberSeats: annexeQuotationMotor?.numberSeats?.toString() ?? "",
      bonus: this.viewMotorcycleQuoteResp
        ? annexeQuotationMotorcycle?.bonus
        : annexeQuotationMotor.bonus,
      redComm: this.viewMotorcycleQuoteResp
        ? annexeQuotationMotorcycle?.redComm
        : annexeQuotationMotor.redComm,
      periodicity: periodicity,
      motorType: motorType,
      categorie: annexeQuotationMotor?.categorie ?? "",
      nbrFormule: annexeQuotationMotor?.nbrFormule,
      cotationNumber: this.viewMotorcycleQuoteResp
        ? motorcyclequotationObj?.cotationNumber
        : annexeQuotationMotor?.cotationNumber,
    };
  }
}
