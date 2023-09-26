import { InfoQuotationMotor, OfferMotor, DevisMotorcycle, UnderwriterMotor, Motorcyclequotation } from '&app/agent-modules/models/NonLifeQuoteDs';
import { Payment, Driving, InputMotorcycleSubscriptionObj, InputMotorSubscriptionObj, BuypolicyDocuments, GetPolicyContractnoautoNonLifeReq } from '&app/agent-modules/models/subscriptionDS';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';


@Component({
  selector: 'app-quote-mngquote-buy-auto-ownerinfo',
  templateUrl: './quote-mngquote-buy-auto-ownerinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-ownerinfo.component.scss']
})
export class QuoteMngquoteBuyAutoOwnerinfoComponent implements OnInit {


  hideRequired: boolean = true;

  fgBuyOwnerInfo=this.formBuilder.group({
   
    txtAddress: new FormControl (''),
    txtCity: new FormControl (''),
  });
  constructor(private formBuilder: FormBuilder,private quoteBuyService:QuoteBuyServiceService) { }




  annexeQuotationMotor:InfoQuotationMotor={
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
  payment:Payment={
    paymentID: '',
    amount: 0,
    date: '',
    status: '',
    channelCode: ''
  };
  driving:Driving={
    categorieDriving: '',
    contact: '',
    firstNameUserLicence: '',
    lastNameUserLicence: '',
    numberLicence: '',
    palceReceived: '',
    receivedDate: ''
  };
  offer:OfferMotor={
    formules: []
  }
  annexeQuotationMotorcycle:DevisMotorcycle={
    bonus: '',
    cylinder: '',
    profession: '',
    redComm: ''
  }
  motorQuotationSelected:UnderwriterMotor={
    periodicity: 0,
    annexeQuotationMotor: this.annexeQuotationMotor,
    offer: this.offer,
    accessory: []
  }
  MotorcycleGuaranteeSelected:Motorcyclequotation={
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
  InputMotorcycleSubscriptionObj:InputMotorcycleSubscriptionObj={
    registration: '',
    markVehicle: '',
    modelVehicle: '',
    dateEffective: '',
    email: '',
    payment:  this.payment,
    motorcycleGuaranteeSelected: this.MotorcycleGuaranteeSelected,
    subscriptionType: 0,
    codeAgent: '',
    sign: ''
  }
  inputMotorSubscriptionObj:InputMotorSubscriptionObj={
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
  buypolicyDocuments:BuypolicyDocuments={
    files: [],
    sign: ''
  }
  getPolicyContractnoautoNonLifeReq:GetPolicyContractnoautoNonLifeReq={
    quoteid: '',
    customerEmail: '',
    productCode: '',
    subscriptionProductType: 0,
    buypolicyDocuments: this.buypolicyDocuments,
    inputMotorSubscriptionObj: this.inputMotorSubscriptionObj,
    inputMotorcycleSubscriptionObj: this.InputMotorcycleSubscriptionObj
  };






  ngOnInit(): void {
  }

  fnSubmit_BuyOwnerInfo()
  {
    if(this.fgBuyOwnerInfo.valid)
    {
     // this.getPolicyContractnoautoNonLifeReq=this.quoteBuyService.g_GetbuyAutoreq();

      //this.getPolicyContractnoautoNonLifeReq.subscriptionProductType =1;
      //this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.
    //this.fgBuyOwnerInfo.value.txtCity;
    
  //  this.quoteBuyService.g_SetbuyAutoreq(this.getPolicyContractnoautoNonLifeReq);

  this.quoteBuyService.setAddress(this.fgBuyOwnerInfo.value.txtAddress);
  this.quoteBuyService.setcity(this.fgBuyOwnerInfo.value.txtCity);

    }
  }
}
