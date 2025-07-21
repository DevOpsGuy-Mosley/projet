import { uploadFile } from "&app/@core/utils/upload-file";
import { CustomerDS } from "&app/agent-modules/models/CustomerDS";
import {
  InfoQuotationMotor,
  OfferMotor,
  DevisMotorcycle,
  UnderwriterMotor,
  Motorcyclequotation,
} from "&app/agent-modules/models/NonLifeQuoteDs";
import {
  Files,
  Payment,
  Driving,
  InputMotorcycleSubscriptionObj,
  InputMotorSubscriptionObj,
  BuypolicyDocuments,
  GetPolicyContractnoautoNonLifeReq,
} from "&app/agent-modules/models/subscriptionDS";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import {
  AfterViewInit,
  Component,
  EventEmitter,
  Inject,
  Input,
  Output,
} from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";

@Component({
  selector: "app-quote-mngquote-buy-auto-drvrinfo",
  templateUrl: "./quote-mngquote-buy-auto-drvrinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-drvrinfo.component.scss"],
})
export class QuoteMngquoteBuyAutoDrvrinfoComponent implements AfterViewInit {
  @Input() quoteAutoSteperForms: FormGroup;
  @Output() handleUpdateSummaryForms = new EventEmitter<boolean>();
  @Input() customerdetails: CustomerDS;

  hideRequired = true;
  usualdriver = true;

  filename = "Sélectionnez le fichier";
  file: Files;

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

  usualdrvryes: boolean;
  usualdrvrno: boolean;
  productcode: string;
  productCodeToNumber: number;
  tempfiles: Files;
  maxDate = new Date();

  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {}

  ngAfterViewInit(): void {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
    this.productcode = sessionStorage.getItem("prodtcode") || "";
    this.productCodeToNumber = Number(this.productcode);

    setTimeout(() => {
      this.updateDriverInfo();
    }, 2000);
  }

  updateDriverValidators(isRequired: boolean, fields: string[]): void {
    // Create a single validator to be applied to each control
    const validator = isRequired ? Validators.required : null;

    // Iterate over the fields array and update validators for each field
    fields.forEach((field) => this.updateControlValidator(field, validator));
  }

  private updateControlValidator(field: string, validator: any): void {
    const control = this.quoteAutoSteperForms
      ?.get("driverInfoForms")
      ?.get(field);

    if (control) {
      if (validator) {
        control.setValidators([validator]); // Set the required validator
      } else {
        control.clearValidators(); // Remove all validators if not required
      }
      control.updateValueAndValidity();
    }
  }

  ddUsualDriver(isDrivervalue: { value: boolean }) {
    if (isDrivervalue.value) {
      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryno")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberno")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingno")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingno")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryyes")
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberyes")
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingyes")
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingyes")
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.updateValueAndValidity();
    }
    if (!isDrivervalue.value) {
      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryyes")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberyes")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingyes")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingyes")
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingyes")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryno")
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnCategoryno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberno")
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtNumberno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingno")
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("txtDateofobtainingno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingno")
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.get("ddnPlaceofobtainingno")
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        ?.get("driverInfoForms")
        ?.updateValueAndValidity();
    }
    this.usualdriver = isDrivervalue.value;
    this.quoteAutoSteperForms?.get("driverInfoForms")?.patchValue({
      isUsualdriver: this.usualdriver,
    });
  }

  handleUsualDriverSubmited() {
    if (this.usualdriver) {
      this.updateDriverInfo();
    }

    this.handleUpdateSummaryForms.emit();

    this.getPolicyContractnoautoNonLifeReq =
      this.quoteBuyService.g_GetbuyAutoreq() as GetPolicyContractnoautoNonLifeReq;

    if (this.isAutoProduct(this.productCodeToNumber)) {
      this.updateUsualDriverStatus();
    }

    this.quoteBuyService.g_SetbuyAutoreq(
      this.getPolicyContractnoautoNonLifeReq,
    );
    this.quoteBuyService.setgreycard(this.filename);
  }

  private updateDriverInfo() {
    this.quoteAutoSteperForms?.get("driverInfoForms")?.patchValue({
      txtLastname: this.customerdetails?.lastName,
      txtFirstname: this.customerdetails?.firstName,
      txtContact: this.customerdetails?.phoneNumber,
    });
  }

  private isAutoProduct(productCode: number): boolean {
    return productCode === 500 || productCode === 505;
  }

  private updateUsualDriverStatus() {
    const usualDriverStatus = !!this.usualdriver;
    this.usualdrvryes = usualDriverStatus;
    this.quoteBuyService.setusualdrvryes(this.usualdrvryes);
  }

  inpfileGreycard(event: Event) {
    const tempfiles: Files = uploadFile(event);

    this.tempfiles = tempfiles;
    this.filename = tempfiles.name;
    this.quoteAutoSteperForms?.get("driverInfoForms")?.patchValue({
      fileNameGreyCard: tempfiles,
    });
  }
}
