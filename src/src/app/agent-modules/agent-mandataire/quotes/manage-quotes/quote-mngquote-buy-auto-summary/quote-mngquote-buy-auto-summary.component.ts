import {
  Component,
  EventEmitter,
  forwardRef,
  Inject,
  Input,
  OnInit,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, NG_VALUE_ACCESSOR } from "@angular/forms";
import { QuoteMngquoteBuyAutoCorrectinfoComponent } from "../quote-mngquote-buy-auto-correctinfo/quote-mngquote-buy-auto-correctinfo.component";
import { QuoteMngquoteBuyAutoTermsComponent } from "../quote-mngquote-buy-auto-terms/quote-mngquote-buy-auto-terms.component";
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
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { uploadFile } from "&app/@core/utils/upload-file";
import { MatDialog } from "@angular/material/dialog";
import { SignaturePadComponent } from "&app/@shares/components/signature-pad/signature-pad.component";

@Component({
  selector: "app-quote-mngquote-buy-auto-summary",
  templateUrl: "./quote-mngquote-buy-auto-summary.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-summary.component.scss"],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => QuoteMngquoteBuyAutoSummaryComponent),
      multi: true,
    },
  ],
})
export class QuoteMngquoteBuyAutoSummaryComponent implements OnInit {
  @ViewChild("signature")
  signaturePad: SignaturePadComponent;

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  @Input() quoteAutoSteperForms: FormGroup;

  usualdrvryes: boolean;
  usualdrvrno: boolean;

  @Output() AcceptEvent = new EventEmitter<boolean>();
  isCorrectInfoAccepted = false;
  isAccepted = false;
  _signature = "";

  hideRequired = true;
  minDate: Date;

  @Output() EditEvent = new EventEmitter<number>();

  signfilename = "Sélectionnez le fichier";
  idfile: Files;
  sign = false;
  upload = false;

  signselection = "1";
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
  files: Files[] = [
    {
      content: "",
      doctype: 0,
      name: "",
    },
  ];

  buypolicyDocuments: BuypolicyDocuments = {
    files: this.files,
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
  signValue = "";
  agentDtls: UserModule;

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

  productcode: string;
  productcodeToNumber: number;

  constructor(
    private dialog: MatDialog,
    private quoteBuyService: QuoteBuyServiceService,
    private userService: UserService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {}

  ngOnInit() {
    this._locale = "fr";
    this._adapter.setLocale(this._locale);
    this.productcodeToNumber = Number(this.productcode);
    this.agentDtls = this.userService.getUserInfos();
    this.minDate = new Date();
  }

  btnEditAgntInfo() {
    this.EditEvent.emit(0);
  }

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

  signuploadChange(event: Event) {
    const tempfile: Files = uploadFile(event);

    this.idfile = tempfile;
    this.tempfile = tempfile;
    this.signfilename = this.tempfile.name;
    this.upload = true;
  }

  chkaccept(checkaccept: boolean) {
    this.isAccepted = checkaccept;
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
      this.AcceptEvent.emit(true);
    } else if (
      checkaccept === false &&
      (this.sign === false || this.upload === false)
    ) {
      this.AcceptEvent.emit(false);
    }
  }

  chkAcceptCorrectInfo(checkaccept: boolean) {
    this.isCorrectInfoAccepted = checkaccept;
    if (checkaccept === true && (this.sign === true || this.upload === true)) {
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
    this.isAccepted = !this.isAccepted;
    this.isCorrectInfoAccepted = !this.isCorrectInfoAccepted;
  }
  signPadDraw() {
    this.sign = true;
  }

  drawComplete(data: MouseEvent | Touch) {
    const quality = 0.9;
    const imageType = "image/jpeg";
    if (data) {
      this.signValue = this.signaturePad?.toDataURL(imageType, quality);
      this.isAccepted = false;
    } else {
      this.signValue = "";
    }
  }

  handleSummarySubmited() {
    const currentSignvalue =
      this.signselection === "1" ? this.signValue : this.idfile.content;
    this.quoteAutoSteperForms?.get("autoSummaryForms")?.patchValue({
      sign: currentSignvalue,
    });
    this.getPolicyContractnoautoNonLifeReq =
      this.quoteBuyService.g_GetbuyAutoreq() as GetPolicyContractnoautoNonLifeReq;

    this.productcode = sessionStorage.getItem("prodtcode") || "";
    if (this.signselection === "1") {
      const data = this.signaturePad.toDataURL("image/jpeg", 0.5);

      this.getPolicyContractnoautoNonLifeReq =
        this.getPolicyContractnoautoNonLifeReq ??
        ({} as GetPolicyContractnoautoNonLifeReq);

      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments = {
        sign: data,
        files: this.files,
      };
    } else {
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.sign =
        this.idfile.content;
    }

    if (this.productcodeToNumber === 500) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorSubscriptionObj.sign =
        this.getPolicyContractnoautoNonLifeReq?.buypolicyDocuments.sign;
      //  console.log(this.tempfile.content);
    } else if (this.productcodeToNumber === 505) {
      this.getPolicyContractnoautoNonLifeReq.inputMotorcycleSubscriptionObj.sign =
        this.getPolicyContractnoautoNonLifeReq?.buypolicyDocuments.sign;
      //  console.log(this.tempfile.content);
    }

    this.quoteBuyService.g_SetbuyAutoreq(
      this.getPolicyContractnoautoNonLifeReq,
    );
  }

  get signature() {
    return this._signature;
  }

  set signature(value: string) {
    this._signature = value;
  }

  public writeValue(value: string) {
    if (!value) {
      return;
    }
    this._signature = value;
  }

  public registerOnChange(fn: Event) {
    return fn;
  }

  public registerOnTouched() {
    // no-op
  }

  public drawBegin() {
    console.log("Begin Drawing");
  }

  public clear() {
    this.signature = "";
  }

  onChange(value: { value: string }) {
    this.signselection = value.value;
  }

  linkTerms() {
    this.dialog.open(QuoteMngquoteBuyAutoTermsComponent);
  }

  linkCorrectInfo() {
    this.dialog.open(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }
}
