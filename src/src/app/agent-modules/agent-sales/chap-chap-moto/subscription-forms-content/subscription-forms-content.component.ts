import { UserService } from "&app/@core/services/user-service";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { uploadFile } from "&app/@core/utils/upload-file";
import { UserModule } from "&app/@shares";
import {
  CHAP_CHAP_CONTRACT_DURATIONS,
  CUBIC_CAPACITIES,
} from "&app/@shares/constants";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import {
  CotationMotorcycleDto,
  CotationMotorcycleResp,
} from "&app/agent-modules/agent-sales/models/chap-chap.model";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CotationService } from "&app/agent-modules/services/chap-chap/cotation/cotation.service";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import { DatePipe } from "@angular/common";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";
import { Observable } from "rxjs";

@Component({
  selector: "app-subscription-forms-content",
  templateUrl: "./subscription-forms-content.component.html",
  styleUrls: ["./subscription-forms-content.component.scss"],
})
export class SubscriptionFormsContentComponent implements OnInit {
  @Input() chapChapForms: FormGroup;

  @Output() aftersubmit: EventEmitter<CotationMotorcycleResp> =
    new EventEmitter<CotationMotorcycleResp>();

  cotationData: CotationMotorcycleResp;
  quotationselection = "1";
  cubicCapacities = CUBIC_CAPACITIES;
  contractDurations = CHAP_CHAP_CONTRACT_DURATIONS;
  getVechDetailsParam: GetVechDetailsParam = {
    agentID: "",
    type: 0,
  };

  minDate: Date = new Date();
  cotationMotorcycleData: CotationMotorcycleDto = {
    customerEmail: "",
    inputsMotorcycle: {
      profession: "",
      cylinder: "",
      typeClient: "",
      periodicity: "",
      seniority: "",
      effectiveDate: "",
      authorClaim: "",
      email: "",
    },
    inputsChapChapMotorCycle: {
      cylinder: "",
      periodicity: "",
      effectiveDate: "",
      identifiant: "",
      nomProprietaire: "",
      prenomsProprietaire: "",
      telephone: "",
      marque: "",
      modele: "",
      emailAgent: "",
    },
  };

  filename = "Sélectionnez le fichier";
  fileUploade: Files;

  isSubmited = false;
  agentDtls: UserModule;
  vechDetails: VechDetails;

  vehicleDtls: Vehicle[] = [
    {
      make: "",
      model: [""],
    },
  ];

  filteredOptions: Observable<Vehicle[]>;

  constructor(
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
    private cotationService: CotationService,
    private datepipe: DatePipe,
  ) {}

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getVechDetailsParam.agentID = this.agentDtls?.codedp;
    this.vehicleList();
  }

  vehicleList() {
    this.getVechDetailsParam.type = 1;
    this.infoservice.vehicleList(this.getVechDetailsParam).subscribe((data) => {
      this.vechDetails = data;
      if (this.vechDetails.apistatus) {
        this.vehicleDtls = this.vechDetails.vehicleDtls as Vehicle[];

        this.handleAutocompletion(this.vehicleDtls);
      }
    });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeMotorField = this.chapChapForms
      ?.get("subscriptionForms")
      ?.get("makeMotor");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeMotorField,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _,
    payementMethod,
  ) => payementMethod.make;

  handleTrackBy: TrackByFunction<{
    label: string;
    value: string;
    type?: string;
  }> = (_, status) => status.value;

  onUploadFile(event: Event) {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) {
      throw new Error("No files selected");
    } else {
      this.fileUploade = uploadFile(event);
      this.filename = this.fileUploade.name;
      this.chapChapForms?.get("subscriptionForms")?.patchValue({
        uploadFiles: this.fileUploade,
      });
    }
  }

  get phoneErrors() {
    const field = this.chapChapForms
      ?.get("subscriptionForms")
      ?.get("ownerContact");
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

  get fullNameErrors() {
    const field = this.chapChapForms?.get("subscriptionForms")?.get("fullName");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get modelMotorErrors() {
    const field = this.chapChapForms
      ?.get("subscriptionForms")
      ?.get("modelMotor");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
  get registrationNumberErrors() {
    const field = this.chapChapForms
      ?.get("subscriptionForms")
      ?.get("registrationNumber");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get makeMotorErrors() {
    const field = this.chapChapForms
      ?.get("subscriptionForms")
      ?.get("makeMotor");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  onPolicyChange(value: string) {
    console.log("on policy change value", value);
  }

  onSubmit() {
    this.isSubmited = true;
    const { subscriptionForms } = this.chapChapForms.value;
    const effectiveDate =
      this.datepipe.transform(subscriptionForms.effDate, "yyyy-MM-dd") || "";

    this.cotationMotorcycleData.customerEmail = this.agentDtls.nameid ?? "";
    this.cotationMotorcycleData.inputsChapChapMotorCycle = {
      cylinder: subscriptionForms.cubcapFormControl,
      periodicity: subscriptionForms.contractDuration,
      effectiveDate: effectiveDate,
      identifiant: subscriptionForms.registrationNumber,
      nomProprietaire: subscriptionForms.fullName,
      prenomsProprietaire: subscriptionForms.fullName,
      telephone: subscriptionForms.ownerContact,
      marque: subscriptionForms.makeMotor,
      modele: subscriptionForms.modelMotor,
      emailAgent: this.agentDtls.nameid,
    };

    this.cotationService
      .postChapChapCotation(this.cotationMotorcycleData)
      .subscribe((res) => {
        this.cotationData = res;
        this.isSubmited = false;

        this.aftersubmit.emit(res);
      });
  }

  isInValidForm() {
    return (
      this.chapChapForms?.get("subscriptionForms")?.invalid || this.isSubmited
    );
  }
}
