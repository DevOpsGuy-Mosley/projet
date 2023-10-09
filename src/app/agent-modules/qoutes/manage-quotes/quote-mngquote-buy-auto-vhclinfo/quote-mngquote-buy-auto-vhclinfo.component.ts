import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuyAutoDeclarationComponent } from '../quote-mngquote-buy-auto-declaration/quote-mngquote-buy-auto-declaration.component';
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
  DocType,
} from '&app/agent-modules/models/InfoServiceDS';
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
import { InfoserviceServiceService } from '&app/agent-modules/services/infoservice-service.service';
import { QuoteBuyServiceService } from '&app/agent-modules/services/quote-buy-service.service';
import { JwtService } from '&app/@core/services/jwt-service';
import { UserModels } from '&app/@shares';

@Component({
  selector: 'app-quote-mngquote-buy-auto-vhclinfo',
  templateUrl: './quote-mngquote-buy-auto-vhclinfo.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-vhclinfo.component.scss'],
})
export class QuoteMngquoteBuyAutoVhclinfoComponent implements OnInit {
  hideRequired: boolean = true;

  filename: string = 'Sélectionnez le fichier';
  file: Files;

  fgBuyVehicleInfo = this.formBuilder.group({
    ddnMake: new FormControl(''),
    txtModel: new FormControl(''),
    txtRegistrationno: new FormControl(''),
    txtChassisno: new FormControl(''),
    ddnCertificateProof: new FormControl(''),
  });
  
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
  files: Files[] = [
    {
      content: '',
      doctype: 0,
      name: '',
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.files,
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
  
  getVechDetailsParam: GetVechDetailsParam = {
    agentID: '',
    type: 0,
  };
  vechDetails: VechDetails;
  vehicleDtls: Vehicle[] = [];
  
  agentDtls: UserModels

  tempfiles: Files;
  productcode: any;
  encodedText: string = '';
  selectfile: boolean = false;
  
  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private quoteBuyService: QuoteBuyServiceService,
    private infoservice: InfoserviceServiceService,
    private jwtService: JwtService
  ) {}

  ngOnInit(): void {
    this.getUserInfos();
    this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files = [];
    this.encodedText = this.quoteBuyService.getEncodetext() || '';
  
    
    this.getVechDetailsParam.agentID = this.agentDtls.codedp;
    let pdtcode: string;

    pdtcode = sessionStorage.getItem('prodtcode') || '';
    if (pdtcode == '500') {
      this.getVechDetailsParam.type = 0;
      console.log('auto');
    } else if (pdtcode == '505') {
      this.getVechDetailsParam.type = 1;
      console.log('moto');
    }

    console.log('req', this.getVechDetailsParam);
    this.infoservice
      .VehicleList(this.getVechDetailsParam)
      .subscribe(async (data) => {
        this.vechDetails = data;
        if (this.vechDetails.apistatus) {
          this.vehicleDtls = this.vechDetails.vehicleDtls;
        }
        console.log('resp', this.vechDetails);
      });
  }

  getUserInfos() {
    this.jwtService.getUserInfos().subscribe((userInfo) => {
      this.agentDtls = userInfo;
    });
  }

  inpFileChange(event: any) {
    let tempfiles: Files = {
      content: '',
      doctype: 0,
      name: '',
    };
    const file: File = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      console.log(reader.result);
      tempfiles.content = reader.result?.toString() || '';
    };
  }

  onCertificateSelection(value: any) {
    if (value == 'File Upload') {
      this.selectfile = true;
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        this.tempfiles
      );
    } else if (value == 'Declaration of Honour') {
      this.selectfile = false;

      let tempfiles2: Files = {
        content: '',
        doctype: 0,
        name: '',
      };
      tempfiles2.content = this.quoteBuyService.getEncodetext();
      tempfiles2.doctype = DocType.DOCX;
      tempfiles2.name = 'Declaration of Honour';

      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        tempfiles2
      );
    }
  }

  fnSubmit_BuyVechlInfo() {
    this.productcode = sessionStorage.getItem('prodtcode') || '';

    if (this.productcode == 500) {
      if (this.fgBuyVehicleInfo.valid) {
        //this.getPolicyContractnoautoNonLifeReq=this.quoteBuyService.g_GetbuyAutoreq();

        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.markVehicle =
          this.fgBuyVehicleInfo.value.ddnMake;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.modelVehicle =
          this.fgBuyVehicleInfo.value.txtModel;
        this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.registration =
          this.fgBuyVehicleInfo.value.txtRegistrationno;
        // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj this.fgBuyVehicleInfo.value.txtChassisno
        // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj this.fgBuyVehicleInfo.value.ddnCertificateProof

        // this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(this.tempfiles);

        this.quoteBuyService.g_SetbuyAutoreq(
          this.getPolicyContractnoautoNonLifeReq
        );

        this.quoteBuyService.setmake(this.fgBuyVehicleInfo.value.ddnMake);
        this.quoteBuyService.setmodel(this.fgBuyVehicleInfo.value.txtModel);
        this.quoteBuyService.setregno(
          this.fgBuyVehicleInfo.value.txtRegistrationno
        );
        this.quoteBuyService.setchassis(
          this.fgBuyVehicleInfo.value.txtChassisno
        );
        this.quoteBuyService.setcertproof(
          this.fgBuyVehicleInfo.value.ddnCertificateProof
        );
        this.quoteBuyService.setuploadcert(this.filename);
      }
    } else if (this.productcode == 505) {
      if (this.fgBuyVehicleInfo.valid) {
        //this.getPolicyContractnoautoNonLifeReq=this.quoteBuyService.g_GetbuyAutoreq();

        this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.markVehicle =
          this.fgBuyVehicleInfo.value.ddnMake;
        this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.modelVehicle =
          this.fgBuyVehicleInfo.value.txtModel;
        this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.registration =
          this.fgBuyVehicleInfo.value.txtRegistrationno;
        // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj this.fgBuyVehicleInfo.value.txtChassisno
        // this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj this.fgBuyVehicleInfo.value.ddnCertificateProof

        // this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(this.tempfiles);

        this.quoteBuyService.g_SetbuyAutoreq(
          this.getPolicyContractnoautoNonLifeReq
        );

        this.quoteBuyService.setmake(this.fgBuyVehicleInfo.value.ddnMake);
        this.quoteBuyService.setmodel(this.fgBuyVehicleInfo.value.txtModel);
        this.quoteBuyService.setregno(
          this.fgBuyVehicleInfo.value.txtRegistrationno
        );
        this.quoteBuyService.setchassis(
          this.fgBuyVehicleInfo.value.txtChassisno
        );
        this.quoteBuyService.setcertproof(
          this.fgBuyVehicleInfo.value.ddnCertificateProof
        );
        this.quoteBuyService.setuploadcert(this.filename);
      }
    }
  }
  
  btnDeclaration() {
    let dialogRef = this.dialog.open(QuoteMngquoteBuyAutoDeclarationComponent);
  }
}
