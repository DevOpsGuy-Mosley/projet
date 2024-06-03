import {
  Component,
  Inject,
  Input,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { MatLegacyDialog as MatDialog } from "@angular/material/legacy-dialog";
import { QuoteMngquoteBuyAutoDeclarationComponent } from "../quote-mngquote-buy-auto-declaration/quote-mngquote-buy-auto-declaration.component";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
  DocType,
} from "&app/agent-modules/models/InfoServiceDS";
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
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { QuoteBuyServiceService } from "&app/agent-modules/services/quote-buy-service.service";
import { UserModule } from "&app/@shares";
import { UserService } from "&app/@core/services/user-service";
import { DateAdapter, MAT_DATE_LOCALE } from "@angular/material/core";
import { translateCalendar } from "&app/@core/utils/translate-calendar";
import { uploadFile } from "&app/@core/utils/upload-file";
import { Observable } from "rxjs";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";

@Component({
  selector: "app-quote-mngquote-buy-auto-vhclinfo",
  templateUrl: "./quote-mngquote-buy-auto-vhclinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-vhclinfo.component.scss"],
})
export class QuoteMngquoteBuyAutoVhclinfoComponent implements OnInit {
  @Input() quoteAutoSteperForms: FormGroup;

  hideRequired = true;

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
    garantie2roues: [],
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

  getVechDetailsParam: GetVechDetailsParam = {
    agentID: "",
    type: 0,
  };
  vechDetails: VechDetails;
  vehicleDtls: Vehicle[] = [
    {
      make: "",
      model: [""],
    },
  ];

  filteredOptions: Observable<Vehicle[]>;

  agentDtls: UserModule;

  tempfiles: Files;
  productcode: string;
  encodedText = "";
  selectfile = false;

  constructor(
    private dialog: MatDialog,
    private quoteBuyService: QuoteBuyServiceService,
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
    private _adapter: DateAdapter<any>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    translateCalendar(this._locale, this._adapter);
  }

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files = [];
    this.encodedText = this.quoteBuyService.getEncodetext() || "";

    this.getVechDetailsParam.agentID = this.agentDtls.codedp;

    const pdtcode = sessionStorage.getItem("prodtcode") || "";
    if (pdtcode === "500") {
      this.getVechDetailsParam.type = 0;
    } else if (pdtcode === "505") {
      this.getVechDetailsParam.type = 1;
    }
    this.vehicleList();
  }

  vehicleList() {
    this.infoservice
      .VehicleList(this.getVechDetailsParam)
      .subscribe(async (data) => {
        this.vechDetails = data;
        if (this.vechDetails.apistatus) {
          this.vehicleDtls = this.vechDetails.vehicleDtls as Vehicle[];
          this.handleAutocompletion(this.vehicleDtls);
        }
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.quoteAutoSteperForms
      ?.get("vehicleInfoForms")
      ?.get("ddnMake");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _,
    payementMethod,
  ) => payementMethod.make;

  inpFileChange(event: Event) {
    const tempfiles: Files = uploadFile(event);

    this.tempfiles = tempfiles;
    this.filename = tempfiles.name;
    this.quoteAutoSteperForms?.get("vehicleInfoForms")?.patchValue({
      fileUpload: this.tempfiles,
    });
  }

  onCertificateSelection(value: string) {
    if (value === "File Upload") {
      this.selectfile = true;
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        this.tempfiles,
      );

      this.quoteAutoSteperForms?.get("vehicleInfoForms")?.patchValue({
        fileUpload: this.tempfiles,
      });
    } else if (value === "Declaration of Honour") {
      this.selectfile = false;
      this.quoteAutoSteperForms;

      const tempfiles2: Files = {
        content: "",
        doctype: 0,
        name: "",
      };

      tempfiles2.content = this.quoteBuyService.getEncodetext();
      tempfiles2.doctype = DocType.DOCX;
      tempfiles2.name = "Declaration of Honour";

      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        tempfiles2,
      );
      this.quoteAutoSteperForms?.get("vehicleInfoForms")?.patchValue({
        fileUpload: tempfiles2,
      });
    }
  }

  btnDeclaration() {
    this.dialog.open(QuoteMngquoteBuyAutoDeclarationComponent);
  }

  get makeMotorErrors() {
    const field = this.quoteAutoSteperForms
      ?.get("vehicleInfoForms")
      ?.get("ddnMake");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
}
