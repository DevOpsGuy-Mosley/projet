import { UserService } from "&app/@core/services/user-service";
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
import { CotationMotorcycleResp } from "&app/agent-modules/models/chap-chap.model";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CotationService } from "&app/agent-modules/services/chap-chap/cotation/cotation.service";
import { InfoserviceServiceService } from "&app/agent-modules/services/infoservice-service.service";
import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
  TrackByFunction,
} from "@angular/core";
import { FormBuilder, FormGroup, Validators } from "@angular/forms";

@Component({
  selector: "app-subscription-forms-content",
  templateUrl: "./subscription-forms-content.component.html",
  styleUrls: ["./subscription-forms-content.component.scss"],
})
export class SubscriptionFormsContentComponent implements OnInit, OnChanges {
  @Input() chapChapForms: FormGroup = this.fb.group({
    subscriptionForms: this.fb.group({
      cubcapFormControl: ["C50", Validators.required],
      contractDuration: ["YEARLY", Validators.required],
      registrationNumber: ["", Validators.required],
      modelMotor: ["", Validators.required],
      makeMotor: ["", Validators.required],
      fullName: ["", Validators.required],
      uploadFiles: ["", Validators.required],
      ownerContact: ["", Validators.required],
      effDate: ["", Validators.required],
    }),
  });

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

  subscriptionForms = this.fb.group({
    cubcapFormControl: ["C50", Validators.required],
    contractDuration: ["YEARLY", Validators.required],
    registrationNumber: ["", Validators.required],
    modelMotor: ["", Validators.required],
    makeMotor: ["", Validators.required],
    fullName: ["", Validators.required],
    uploadFiles: ["", Validators.required],
    ownerContact: ["", Validators.required],
    effDate: ["", Validators.required],
  });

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
    private fb: FormBuilder,
  ) {}

  ngOnChanges(changes: SimpleChanges) {
    this.subscriptionForms =
      changes.chapChapForms.currentValue.controls["subscriptionForms"];
  }

  ngOnInit() {
    this.agentDtls = this.userService.getUserInfos();
    this.getVechDetailsParam.agentID = this.agentDtls?.codedp;
    this.vehicleList();
  }

  vehicleList() {
    this.getVechDetailsParam.type = 1;
    this.infoservice.VehicleList(this.getVechDetailsParam).subscribe((data) => {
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
    const field = this.subscriptionForms?.get("ownerContact");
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
    console.log("chapChapForms", this.chapChapForms.value);
    console.log("subscriptionForms", this.subscriptionForms.value);
    this.aftersubmit.emit(this.subscriptionForms.value);
    // const formsData = {};
    // this.cotationService
    //   .postChapChapCotation(formsData as CotationMotorcycleDto)
    //   .subscribe((res) => {
    //     this.cotationData = res;
    //     this.aftersubmit.emit(res);
    //   });
  }

  isValidForm() {
    return this.subscriptionForms?.valid;
  }
}
