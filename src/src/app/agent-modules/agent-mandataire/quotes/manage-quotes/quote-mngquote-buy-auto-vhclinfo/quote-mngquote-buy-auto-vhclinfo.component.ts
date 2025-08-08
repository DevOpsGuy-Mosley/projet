import {
  Component,
  Inject,
  Input,
  OnInit,
  TrackByFunction,
} from "@angular/core";
import { FormGroup, Validators } from "@angular/forms";
import { QuoteMngquoteBuyAutoDeclarationComponent } from "../quote-mngquote-buy-auto-declaration/quote-mngquote-buy-auto-declaration.component";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
  DocType,
} from "&app/agent-modules/models/InfoServiceDS";
import {
  InfoQuotationMotor,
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
import { MatDialog } from "@angular/material/dialog";
import {
  DEFAULT_DRIVING,
  DEFAULT_FILES,
  DEFAULT_PAYMENT,
  DEFAULT_VEHICLE,
} from "&app/@shares/constants/qoutes";

@Component({
  selector: "app-quote-mngquote-buy-auto-vhclinfo",
  templateUrl: "./quote-mngquote-buy-auto-vhclinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-vhclinfo.component.scss"],
})
export class QuoteMngquoteBuyAutoVhclinfoComponent implements OnInit {
  @Input() quoteAutoSteperForms: FormGroup;

  hideRequired = true;
  filename = "Sélectionnez le fichier";
  selectfile = false;
  productcode: string;
  encodedText = "";

  // Data Initialization
  files: Files[] = [DEFAULT_FILES];
  payment: Payment = { ...DEFAULT_PAYMENT };
  driving: Driving = { ...DEFAULT_DRIVING };
  filteredOptions: Observable<Vehicle[]>;

  // Objects
  annexeQuotationMotor: InfoQuotationMotor = this.initializeQuotationMotor();
  annexeQuotationMotorcycle: DevisMotorcycle =
    this.initializeQuotationMotorcycle();
  motorQuotationSelected: UnderwriterMotor = this.initializeMotorQuotation();
  MotorcycleGuaranteeSelected: Motorcyclequotation =
    this.initializeMotorcycleQuotation();
  inputMotorSubscriptionObj: InputMotorSubscriptionObj =
    this.initializeMotorSubscription();
  InputMotorcycleSubscriptionObj: InputMotorcycleSubscriptionObj =
    this.initializeMotorcycleSubscription();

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

  vehicleDtls: Vehicle[] = [DEFAULT_VEHICLE];
  agentDtls: UserModule;
  tempfiles: Files;
  vechDetails: VechDetails;

  // Initialization Methods
  private initializeQuotationMotor(): InfoQuotationMotor {
    return {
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
  }

  private initializeQuotationMotorcycle(): DevisMotorcycle {
    return {
      bonus: "",
      cylinder: "",
      profession: "",
      redComm: "",
    };
  }

  private initializeMotorQuotation(): UnderwriterMotor {
    return {
      periodicity: 0,
      annexeQuotationMotor: this.annexeQuotationMotor,
      offer: { formules: [] },
      accessory: [],
      garantie2roues: [],
    };
  }

  private initializeMotorcycleQuotation(): Motorcyclequotation {
    return {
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
  }

  private initializeMotorSubscription(): InputMotorSubscriptionObj {
    return {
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
  }

  private initializeMotorcycleSubscription(): InputMotorcycleSubscriptionObj {
    return {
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
  }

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
      .vehicleList(this.getVechDetailsParam)
      .subscribe(async (data: VechDetails) => {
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
    _: any,
    payementMethod: { make: any },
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
    const vehicleInfoForms = this.quoteAutoSteperForms?.get("vehicleInfoForms");
    if (!vehicleInfoForms) return;

    if (value === "File Upload") {
      this.selectfile = true;
      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        this.tempfiles,
      );
      this.setValidatorscertificateProofUpload(this.tempfiles);
    } else if (value === "Declaration of Honour") {
      this.selectfile = false;

      const tempfiles2: Files = {
        content: this.quoteBuyService.getEncodetext(),
        doctype: DocType.DOCX,
        name: "Declaration of Honour",
      };

      this.getPolicyContractnoautoNonLifeReq.buypolicyDocuments.files.push(
        tempfiles2,
      );
      this.setValidatorscertificateProofUpload(tempfiles2);
    }
  }

  setValidatorscertificateProofUpload = (file: Files | null) => {
    const certificateProofUploadControl = this.quoteAutoSteperForms?.get(
      "vehicleInfoForms.certificateProofUpload",
    );

    if (!file) {
      certificateProofUploadControl?.setValidators(Validators.required);
    } else {
      certificateProofUploadControl?.removeValidators(Validators.required);

      const fileUploadControl = this.quoteAutoSteperForms?.get(
        "vehicleInfoForms.fileUpload",
      );
      fileUploadControl?.patchValue(file);
    }

    certificateProofUploadControl?.updateValueAndValidity();
  };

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
