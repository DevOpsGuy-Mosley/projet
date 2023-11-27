import {
  NgSignaturePadOptions,
  SignaturePadComponent,
} from '@almothafar/angular-signature-pad';
import { DatePipe } from '@angular/common';
import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnInit,
  Output,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  NG_VALUE_ACCESSOR,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { RepresentativeAgentDto } from 'src/app/Model/authModelDS';
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from '../quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component';
import { QuoteMngquoteBuyAutoTermsComponent } from '../quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component';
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
import { UserModule } from '&app/@shares';
import { CookieService } from 'ngx-cookie-service';
import { UserService } from '&app/@core/services/user-service';

@Component({
  selector: 'app-quote-mngquote-buy-auto-summary',
  templateUrl: './quote-mngquote-buy-auto-summary.component.html',
  styleUrls: ['./quote-mngquote-buy-auto-summary.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuyAutoSummaryComponent),
      multi: true,
    },
  ],
})
export class QuoteMngquoteBuyAutoSummaryComponent implements OnInit {
  @ViewChild('signature')
  public signaturePad: SignaturePadComponent;
  public signaturePadOptions: NgSignaturePadOptions = {
    // passed through to szimek/signature_pad constructor
    minWidth: 5,
    canvasWidth: 500,
    canvasHeight: 300,
  };

  @Input() quoteAutoSteperForms:FormGroup

  usualdrvryes: boolean;
  usualdrvrno: boolean;

  @Output() AcceptEvent = new EventEmitter<boolean>();

  public _signature: any = null;

  public propagateChange: Function;

  hideRequired: boolean = true;
  minDate: Date;
  maxDate: Date;
 
  @Output() EditEvent = new EventEmitter<number>();

  signfilename: string = 'Sélectionnez le fichier';
  idfile: Files;
  sign: boolean = false;
  upload: boolean = false;

  
  signselection: string = '1';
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
  
  agentDtls: UserModule
  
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
  
  productcode: any;
  
  constructor(
    private dialog: MatDialog,
    private formBuilder: FormBuilder,
    private quoteBuyService: QuoteBuyServiceService,
    private datepipe: DatePipe,
    private userService: UserService
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos()
    this.minDate = new Date();
    this.maxDate = new Date();
    this.minDate.setDate(this.minDate.getDate() + 1);
    this.maxDate.setDate(this.minDate.getDate() + 90);
  }


 

  btnEditAgntInfo() {
    this.EditEvent.emit(0);
  }
  // btnEditGuruntInfo(){
  //   this.EditEvent.emit(1);

  // }
  btnEditOwnrIfo() {
    this.EditEvent.emit(1);
  }
  btnEditVhclInfo() {
    this.EditEvent.emit(2);
  }
  btnEditDrvrInfo() {
    this.EditEvent.emit(3);
  }
  tempfile: Files;
  signuploadChange(event: any) {
    console.log(event);
    let tempfile: Files = {
      content: '',
      doctype: 0,
      name: '',
    };
    const file: File = event.target.files[0];
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      console.log(reader.result);
      tempfile.content = reader.result?.toString() || '';
    };
    tempfile.name = file.name;
    tempfile.doctype =
      this.quoteBuyService.getFileType(
        event.target.files[0].name.split('.').pop().toUpperCase()
      ) || 0;

    this.tempfile = tempfile;
    this.signfilename = event.target.files[0].name;
    this.upload = true;
  }

  chkaccept(checkaccept: boolean) {
    console.log('chk', checkaccept);
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
      console.log('emit');
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept === false &&
      (this.sign === false || this.upload === false)
    ) {
      this.AcceptEvent.emit(false);
    }
  }
  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }
  signPadDraw(sign: any) {
    console.log('Begin Drawing', sign);
    this.sign = true;
    console.log(this.sign);
  }
  
  handleSummarySubmited() {
    this.getPolicyContractnoautoNonLifeReq =
      this.quoteBuyService.g_GetbuyAutoreq();

    this.productcode = sessionStorage.getItem('prodtcode') || '';
    const data = this.signaturePad.toDataURL('image/jpeg', 0.5);

   

    if (this.signselection === '1') {
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.sign = data;
      this.quoteAutoSteperForms.get('autoSummaryForms')?.patchValue({
        sign:data
      })
    } else {
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.sign =
        this.idfile.content;
        this.quoteAutoSteperForms.get('autoSummaryForms')?.patchValue({
          sign: this.idfile.content
        })
    }

    if (this.productcode === 500) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.sign =
        this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.sign;
      //  console.log(this.tempfile.content);
    } else if (this.productcode === 505) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.sign =
        this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.sign;
      //  console.log(this.tempfile.content);
    }

    this.quoteBuyService.g_SetbuyAutoreq(
      this.getPolicyContractnoautoNonLifeReq
    );
  }

  get signature(): any {
    return this._signature;
  }

  set signature(value: any) {
    this._signature = value;
    this.propagateChange(this.signature);
  }

  public writeValue(value: any): void {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: any): void {
    this.propagateChange = fn;
  }

  public registerOnTouched(): void {
    // no-op
  }

  public drawBegin(): void {
    console.log('Begin Drawing');
  }

  public clear(): void {
    this.signature = '';
  }
  onChange(value: any) {
    this.signselection = value.value;
  }
  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyAutoTermsComponent);
  }

  linkCorrectInfo() {
    this.dialog.open(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }
}
