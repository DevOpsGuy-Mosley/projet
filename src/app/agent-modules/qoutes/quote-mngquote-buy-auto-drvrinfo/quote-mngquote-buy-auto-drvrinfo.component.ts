import { CustomerDS } from '&app/agent-modules/models/CustomerDS';
import { InfoQuotationMotor, OfferMotor, DevisMotorcycle, UnderwriterMotor, Motorcyclequotation } from '&app/agent-modules/models/NonLifeQuoteDs';
import { Files, Payment, Driving, InputMotorcycleSubscriptionObj, InputMotorSubscriptionObj, BuypolicyDocuments, GetPolicyContractnoautoNonLifeReq } from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, Validators } from '@angular/forms';


@Component({
  selector: 'app-quote-mngquote-buy-auto-drvrinfo',
  templateUrl: './quote-mngquote-buy-auto-drvrinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-drvrinfo.component.scss']
})
export class QuoteMngquoteBuyAutoDrvrinfoComponent implements OnInit {

  hideRequired: boolean = true;
  usualdriver: string = "1";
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
    oSvrson: ''
  }

  filename: string = "Sélectionnez le fichier";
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
    cotationNumber: ''
  }
  payment: Payment = {
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: ''
  };
  driving: Driving = {
    categorieDriving: '',
    contact: '',
    firstNameUserLicence: '',
    lastNameUserLicence: '',
    numberLicence: '',
    palceReceived: '',
    receivedDate: ''
  };
  offer: OfferMotor = {
    formules: []
  }
  annexeQuotationMotorcycle: DevisMotorcycle = {
    bonus: '',
    cylinder: '',
    profession: '',
    redComm: ''
  }
  motorQuotationSelected: UnderwriterMotor = {
    periodicity: 0,
    annexeQuotationMotor: this.annexeQuotationMotor,
    offer: this.offer,
    accessory: []
  }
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
    periodicity: 0
  }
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
    sign: ''
  }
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
    sign: ''
  };
  buypolicyDocuments: BuypolicyDocuments = {
    files: [],
    sign: ''
  }
  getPolicyContractnoautoNonLifeReq: GetPolicyContractnoautoNonLifeReq = {
    quoteid: '',
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputMotorSubscriptionObj: this.inputMotorSubscriptionObj,
    inputMotorcycleSubscriptionObj: this.InputMotorcycleSubscriptionObj
  };


  fgBuydriverInfo = this.formBuilder.group({
    ddnCategoryyes: new FormControl(''),
    txtNumberyes: new FormControl(''),
    txtDateofobtainingyes: new FormControl(''),
    ddnPlaceofobtainingyes: new FormControl(''),

    ddnTitle: new FormControl(''),
    txtLastname: new FormControl(''),
    txtFirstname: new FormControl(''),
    txtContact: new FormControl(''),

    ddnCategoryno: new FormControl(''),
    txtNumberno: new FormControl(''),
    txtDateofobtainingno: new FormControl(''),
    ddnPlaceofobtainingno: new FormControl(''),

  });
  usualdrvryes:boolean;
  usualdrvrno:boolean;
  productcode:any;

  constructor(private formBuilder: FormBuilder, private quoteBuyService: QuoteBuyServiceService,private datepipe: DatePipe) { }

  ngOnInit(): void {

    this.fgBuydriverInfo.get('ddnCategoryyes')?.setValidators([Validators.required]);
    this.fgBuydriverInfo.get('txtNumberyes')?.setValidators([Validators.required]);
    this.fgBuydriverInfo.get('txtDateofobtainingyes')?.setValidators([Validators.required]);
    this.fgBuydriverInfo.get('ddnPlaceofobtainingyes')?.setValidators([Validators.required]);

    this.fgBuydriverInfo.updateValueAndValidity();

    this.fgBuydriverInfo.valueChanges.subscribe(d => {
      if (this.fgBuydriverInfo.valid) {
        console.warn("form true");
      }
    })

  }

  // onChange(event: any) {
  //   this.file = event.target.files[0];
  //   this.filename = this.file.name;
  // }
  // onChangeno(event: any) {
  //   this.file = event.target.files[0];
  //   this.filename = this.file.name;
  // }
  ddUsualDriver(value: any) {

    if (value.value == "1") {

      this.fgBuydriverInfo.get('ddnCategoryno')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnCategoryno')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtNumberno')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtNumberno')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtDateofobtainingno')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtDateofobtainingno')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('ddnPlaceofobtainingno')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnPlaceofobtainingno')?.updateValueAndValidity();

      //this.fgBuydriverInfo.updateValueAndValidity();

      this.fgBuydriverInfo.get('ddnCategoryyes')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnCategoryyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtNumberyes')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtNumberyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtDateofobtainingyes')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtDateofobtainingyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('ddnPlaceofobtainingyes')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnPlaceofobtainingyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.updateValueAndValidity();

    }
    if (value.value == "2") {
      this.fgBuydriverInfo.get('ddnCategoryyes')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnCategoryyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtNumberyes')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtNumberyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtDateofobtainingyes')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtDateofobtainingyes')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('ddnPlaceofobtainingyes')?.removeValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnPlaceofobtainingyes')?.updateValueAndValidity();

      // this.fgBuydriverInfo.updateValueAndValidity();


      this.fgBuydriverInfo.get('ddnCategoryno')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnCategoryno')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtNumberno')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtNumberno')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('txtDateofobtainingno')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('txtDateofobtainingno')?.updateValueAndValidity();

      this.fgBuydriverInfo.get('ddnPlaceofobtainingno')?.setValidators([Validators.required]);
      this.fgBuydriverInfo.get('ddnPlaceofobtainingno')?.updateValueAndValidity();

      this.fgBuydriverInfo.updateValueAndValidity();

    }
    this.usualdriver = value.value;
  }

  fnSubmit_BuydriverInfo() {

    this.getPolicyContractnoautoNonLifeReq = this.quoteBuyService.g_GetbuyAutoreq();
    this.customerDS = this.quoteBuyService.g_GetCustomerRespForbuy();

    this.productcode=sessionStorage.getItem('prodtcode') || '';

    if(this.productcode==500){

    if (this.fgBuydriverInfo.valid) {
      if (this.usualdriver == '1') {
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.categorieDriving = this.fgBuydriverInfo.value.ddnCategoryyes;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.numberLicence = this.fgBuydriverInfo.value.txtNumberyes;
        // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.receivedDate = this.fgBuydriverInfo.value.txtDateofobtainingyes;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.palceReceived = this.fgBuydriverInfo.value.ddnPlaceofobtainingyes;

        //this.fgBuydriverInfo.value.ddnTitle
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.lastNameUserLicence = this.customerDS.lastName;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.firstNameUserLicence = this.customerDS.firstName;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.contact = this.customerDS.phoneNumber;

        let date: Date = this.fgBuydriverInfo.value.txtDateofobtainingyes;
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.receivedDate = this.datepipe.transform(date, 'yyyy-MM-dd') || '';

      
      this.quoteBuyService.setcategoryyes(this.fgBuydriverInfo.value.ddnCategoryyes);
      this.quoteBuyService.setnumberyes(this.fgBuydriverInfo.value.txtNumberyes);
      this.quoteBuyService.setdateObtainedyes(this.fgBuydriverInfo.value.txtDateofobtainingyes);
      this.quoteBuyService.setplaceObtainedyes(this.fgBuydriverInfo.value.ddnPlaceofobtainingyes);

      this.usualdrvryes=true;
      this.quoteBuyService.setusualdrvryes(this.usualdrvryes);

      }
      else if (this.usualdriver == '2') {
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.categorieDriving = this.fgBuydriverInfo.value.ddnCategoryno;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.numberLicence = this.fgBuydriverInfo.value.txtNumberno;
        // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.receivedDate = this.fgBuydriverInfo.value.txtDateofobtainingno;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.palceReceived = this.fgBuydriverInfo.value.ddnPlaceofobtainingno;

        //this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.lastNameUserLicence= this.fgBuydriverInfo.value.ddnTitle;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.lastNameUserLicence = this.fgBuydriverInfo.value.txtLastname;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.firstNameUserLicence = this.fgBuydriverInfo.value.txtFirstname;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.contact = this.fgBuydriverInfo.value.txtContact;

        let date: Date =this.fgBuydriverInfo.value.txtDateofobtainingno;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.driving.receivedDate = this.datepipe.transform(date, 'yyyy-MM-dd') || '';

      this.quoteBuyService.settitle(this.fgBuydriverInfo.value.ddnTitle);
      this.quoteBuyService.setlastname(this.fgBuydriverInfo.value.txtLastname);
      this.quoteBuyService.setfirstname(this.fgBuydriverInfo.value.txtFirstname);
      this.quoteBuyService.setcontact(this.fgBuydriverInfo.value.txtContact);
      this.quoteBuyService.setcategoryno(this.fgBuydriverInfo.value.ddnCategoryno);
      this.quoteBuyService.setnumberno(this.fgBuydriverInfo.value.txtNumberno);
      this.quoteBuyService.setdateObtainedno(this.fgBuydriverInfo.value.txtDateofobtainingno);
      this.quoteBuyService.setplaceObtainedno(this.fgBuydriverInfo.value.ddnPlaceofobtainingno);

      this.usualdrvryes=false;
      this.quoteBuyService.setusualdrvryes(this.usualdrvryes);

      }
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(this.tempfiles);

      this.quoteBuyService.g_SetbuyAutoreq(this.getPolicyContractnoautoNonLifeReq);

      this.quoteBuyService.setgreycard(this.filename);

    }

  }


 else if(this.productcode==505){

    if (this.fgBuydriverInfo.valid) {
      if (this.usualdriver == '1') {
        this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(this.tempfiles);
      }
      else if (this.usualdriver == '2') {
        this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(this.tempfiles);
      }
     

      this.quoteBuyService.g_SetbuyAutoreq(this.getPolicyContractnoautoNonLifeReq);

      this.quoteBuyService.setgreycard(this.filename);

    }

  }


  }

  tempfiles: Files ;


  inpfileGreycard(event: any) {
    let tempfiles: Files = {
      content: '',
      doctype: 0,
      name: ''
    };
    const file: File = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      console.log(reader.result);
      tempfiles.content = reader.result?.toString() || '';

    };
    tempfiles.name = file.name;
    tempfiles.doctype = this.quoteBuyService.getFileType((event.target.files[0].name.split('.').pop()).toUpperCase()) || 0;
    this.tempfiles = tempfiles;
    this.filename=event.target.files[0].name;

       
  }



}
