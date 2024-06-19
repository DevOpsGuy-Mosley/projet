import { UserService } from "&app/@core/services/user-service";
import { uploadFile } from "&app/@core/utils/upload-file";
import { UserModule } from "&app/@shares";
import {
  GetVechDetailsParam,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import {
  CotationMotorcycleDto,
  CotationMotorcycleResp,
} from "&app/agent-modules/models/chap-chap.model";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CotationService } from "&app/agent-modules/services/chap-chap/cotation/cotation.service";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import {
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup } from "@angular/forms";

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
  cubicCapacities = [
    { label: "C50", value: "C50" },
    { label: "cubicCapacity_C51_99", value: "C51_99" },
    { label: "cubicCapacity_C100_175", value: "C100_175" },
    { label: "cubicCapacity_C176_350", value: "C176_350" },
    { label: "cubicCapacity_CPLUS350", value: "CPLUS350" },
  ];

  contractDurations = [
    // { label: "mnth", value: "MONTHLY", type: "1" },
    // { label: "mnth", value: "QUARTERLY", type: "3" },
    // { label: "mnth", value: "SEMESTERLY", type: "6" },
    { label: "mnth", value: "YEARLY", type: "12" },
  ];

  getVechDetailsParam: GetVechDetailsParam = {
    agentID: "",
    type: 0,
  };

  minDate: Date = new Date();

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

  constructor(
    private infoservice: InfoserviceServiceService,
    private userService: UserService,
    private cotationService: CotationService,
  ) {}

  ngOnInit(): void {
    this.agentDtls = this.userService.getUserInfos();
    this.getVechDetailsParam.agentID = this.agentDtls.codedp;
    this.vehicleList();
  }

  vehicleList() {
    this.getVechDetailsParam.type = 1;
    this.infoservice
      .VehicleList(this.getVechDetailsParam)
      .subscribe(async (data) => {
        this.vechDetails = data;
        if (this.vechDetails.apistatus) {
          this.vehicleDtls = this.vechDetails.vehicleDtls as Vehicle[];
        }
      });
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _,
    payementMethod,
  ) => payementMethod.make;

  handleTrackBy: TrackByFunction<{
    label: string;
    value: string;
    type: string;
  }> = (index, status) => status.value;

  onUploadFile(event: Event) {
    this.fileUploade = uploadFile(event);
    this.filename = this.fileUploade.name;
    this.chapChapForms?.get("subscriptionForms")?.patchValue({
      uploadFiles: this.fileUploade,
    });
  }

  get phoneErrors() {
    const field = this.chapChapForms
      .get("subscriptionForms")
      ?.get("ownerContact");
    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      } else if (field?.errors?.["pattern"]) {
        return "phone_number_warning";
      }
    } else if (field?.errors && (!field.touched || !field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  onPolicyChange(value: string) {
    console.log("on policy change value", value);
  }

  onSubmit() {
    this.isSubmited = true;
    const formsData = {};
    this.cotationService
      .postChapChapCotation(formsData as CotationMotorcycleDto)
      .subscribe((res) => {
        this.cotationData = res;
        this.aftersubmit.emit(res);
      });
  }

  isValidForm() {
    return this.chapChapForms?.get("subscriptionForms")?.valid;
  }
}
