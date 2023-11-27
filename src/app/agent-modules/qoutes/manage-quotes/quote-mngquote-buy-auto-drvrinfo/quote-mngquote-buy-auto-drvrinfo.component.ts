import { CustomerDS } from '&app/agent-modules/models/CustomerDS';
import {
  InfoQuotationMotor,
  OfferMotor,
  DevisMotorcycle,
  UnderwriterMotor,
  Motorcyclequotation,
} from '&app/agent-modules/models/NonLifeQuoteDs';
import {
  Files,
  Payment,
  Driving,
  InputMotorcycleSubscriptionObj,
  InputMotorSubscriptionObj,
  BuypolicyDocuments,
  GetPolicyContractnoautoNonLifeReq,
} from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  FormGroup,
  Validators,
} from '@angular/forms';

@Component({
  selector: 'app-quote-mngquote-buy-auto-drvrinfo',
  templateUrl: './quote-mngquote-buy-auto-drvrinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-drvrinfo.component.scss'],
})
export class QuoteMngquoteBuyAutoDrvrinfoComponent implements OnInit {
  @Input() quoteAutoSteperForms: FormGroup;
  @Output()handleUpdateSummaryForms =new EventEmitter<any>(); 

  hideRequired: boolean = true;
  usualdriver= true;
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

  filename: string = 'Sélectionnez le fichier';
  file: Files;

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

  usualdrvryes: boolean;
  usualdrvrno: boolean;
  productcode: string;
  productCodeToNumber:number
  tempfiles: Files;

  constructor(
    private quoteBuyService: QuoteBuyServiceService,
    private datepipe: DatePipe
  ) {}

  ngOnInit() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';
    this.productCodeToNumber = Number(this.productcode)
  }

  ddUsualDriver(isDrivervalue: {value:boolean}) {
  
    if (isDrivervalue.value) {
      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryno')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberno')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingno')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingno')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryyes')
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberyes')
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingyes')
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingyes')
        ?.setValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.updateValueAndValidity();
    }
    if (!isDrivervalue.value) {
      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryyes')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberyes')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingyes')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingyes')
        ?.removeValidators([Validators.required]);

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingyes')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryno')
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnCategoryno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberno')
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtNumberno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingno')
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('txtDateofobtainingno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingno')
        ?.setValidators([Validators.required]);
      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.get('ddnPlaceofobtainingno')
        ?.updateValueAndValidity();

      this.quoteAutoSteperForms
        .get('driverInfoForms')
        ?.updateValueAndValidity();
    }
    this.usualdriver = isDrivervalue.value;
    this.quoteAutoSteperForms
    .get('driverInfoForms')?.patchValue({
      isUsualdriver: this.usualdriver
    })
  }

  handleUsualDriverSubmited() {
    this.handleUpdateSummaryForms.emit()
    this.getPolicyContractnoautoNonLifeReq =
      this.quoteBuyService.g_GetbuyAutoreq();
    this.customerDS = this.quoteBuyService.g_GetCustomerRespForbuy();

    if (this.productCodeToNumber === 500) {
      if (this.usualdriver) {
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.lastNameUserLicence =
          this.customerDS.lastName;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.firstNameUserLicence =
          this.customerDS.firstName;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.contact =
          this.customerDS.phoneNumber;
        this.usualdrvryes = true;
        this.quoteBuyService.setusualdrvryes(this.usualdrvryes);
      } else if (!this.usualdriver) {
        this.usualdrvryes = false;
        this.quoteBuyService.setusualdrvryes(this.usualdrvryes);
      }
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        this.tempfiles
      );

      this.quoteBuyService.g_SetbuyAutoreq(
        this.getPolicyContractnoautoNonLifeReq
      );

      this.quoteBuyService.setgreycard(this.filename);
    } else if (this.productCodeToNumber === 505) {
      if (this.usualdriver) {
        this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
          this.tempfiles
        );
      } else if (!this.usualdriver) {
        this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
          this.tempfiles
        );
      }

      this.quoteBuyService.g_SetbuyAutoreq(
        this.getPolicyContractnoautoNonLifeReq
      );

      this.quoteBuyService.setgreycard(this.filename);
    }
  }

  inpfileGreycard(event: any) {
    let tempfiles: Files = {
      content: '',
      doctype: 0,
      name: '',
    };

    const file: File = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = () => {
      tempfiles.content = reader.result?.toString() || '';
    };

    tempfiles.name = file.name;

    tempfiles.doctype =
      this.quoteBuyService.getFileType(
        event.target.files[0].name.split('.').pop().toUpperCase()
      ) || 0;
    this.tempfiles = tempfiles;
    this.filename = event.target.files[0].name;

    this.quoteAutoSteperForms.get('driverInfoForms')?.patchValue({
      fileNameGreyCard:tempfiles
    })
  }
}
