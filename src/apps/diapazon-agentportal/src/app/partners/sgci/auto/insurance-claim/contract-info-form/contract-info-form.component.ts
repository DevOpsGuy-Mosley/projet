import { AutoMakeService } from "&app/@core/services/auto/auto-make.service";
import { OcrService } from "&app/@core/services/ocr/ocr.service";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { CLAIMS_TYPE, DEFAULT_VEHICLE } from "&app/@shares/constants/qoutes";
import { AutoMakeDto } from "&app/@shares/models/auto";
import {
  OcrDataType,
  OcrDataVehicle,
  OcrDataVehicleRegistrationDoc,
} from "&app/@shares/models/ocr.model";
import {
  Files,
  VechDetails,
  Vehicle,
} from "&app/agent-modules/models/InfoServiceDS";
import { PartnerCustomerProfile } from "&app/partners/sgci/modules/auth.module";
import { SgciAuthService } from "&app/partners/sgci/services/sgci-auth/sgci-auth.service";
import { CommonModule } from "@angular/common";
import {
  Component,
  EventEmitter,
  Inject,
  Input,
  OnInit,
  Output,
  TrackByFunction,
} from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import {
  DateAdapter,
  MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { Observable } from "rxjs";

@Component({
  selector: "app-contract-info-form",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,

    MatStepperModule,
    MatToolbarModule,
    MatIconModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatOptionModule,
    MatAutocompleteModule,
    MatDatepickerModule,
    MatButtonModule,
  ],
  providers: [{ provide: MAT_DATE_LOCALE, useValue: "fr" }],
  templateUrl: "./contract-info-form.component.html",
  styleUrl: "./contract-info-form.component.scss",
})
export class ContractInfoFormComponent implements OnInit {
  @Input() insuranceClaimForms: FormGroup;
  @Output()
  getVehicleRegistrationDoc: EventEmitter<OcrDataVehicle> =
    new EventEmitter<OcrDataVehicle>();

  claimsType = CLAIMS_TYPE;

  scanVehicleRegistrationDoc = "scan_vehicle_registration_document";
  vechDetails: VechDetails;
  vehicleDtls: Vehicle[] = [DEFAULT_VEHICLE];
  filteredOptions: Observable<Vehicle[]>;
  isSubmitedLoading = false;

  maxDate = new Date();

  getVechDetailsParam: AutoMakeDto = {
    custemerID: 0,
    type: 0,
  };
  partnerCustomerProfile: PartnerCustomerProfile;

  constructor(
    private translationService: TranslationService,
    private autoMakeService: AutoMakeService,
    private sgciAuthService: SgciAuthService,
    private ocrService: OcrService,

    private dateAdapter: DateAdapter<Date>,
    @Inject(MAT_DATE_LOCALE) public _locale: string,
  ) {
    this.translationService.handleTranslation();
    this._locale = "fr";
    this.dateAdapter.setLocale(this._locale);
  }

  ngOnInit() {
    this.vehicleList();
    this.partnerCustomerProfile =
      this.sgciAuthService.getPartnerCustomerProfile();
  }

  vehicleList() {
    this.autoMakeService
      .autoMakeList(this.getVechDetailsParam)
      .subscribe(async (data: VechDetails) => {
        this.vechDetails = data;
        this.vehicleDtls = this.vechDetails.autoMotor;
        this.handleAutocompletion(this.vehicleDtls);
      });
  }

  handleAutocompletion(vehiculeDetails: Vehicle[]) {
    const makeAbstractControl = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("make");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  async handleDownloadVehicleRegistrationDoc(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.scanVehicleRegistrationDoc = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];
      const ocrData = {
        customerID: 25408,
        emailID: this.partnerCustomerProfile.emailclient,
        filesUpload: tempfiles,
        ocrDataType: OcrDataType.CARTE_GRISE_AUTO,
      };

      this.insuranceClaimForms?.get("contractInfoForm").patchValue({
        vehicleRegistrationDoc: tempfiles,
      });

      this.ocrService
        .postOcrData<OcrDataVehicleRegistrationDoc>(ocrData)
        .subscribe({
          next: (response) => {
            this.updateFormsData(response);
          },
          error: (err) => {
            console.log("ocrData err", err);
          },
        });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  updateFormsData(
    ocrDataVehicleRegistrationDoc: OcrDataVehicleRegistrationDoc,
  ) {
    const ocrDatas = ocrDataVehicleRegistrationDoc.ocrDatas;
    this.getVehicleRegistrationDoc.emit(ocrDatas);
    this.insuranceClaimForms?.get("contractInfoForm")?.patchValue({
      claimType: "AUTO",
      make: ocrDatas.regCertCarMark,
      vehicleRegistrationNumber: ocrDatas.documentNumber ?? "",
    });
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _: any,
    payementMethod: { make: string },
  ) => payementMethod.make;

  get claimTypeFormControlErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("claimType");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get contractNoFormControlErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("contractNo");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }
  get formulasFormControlErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("formulas");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get vehicleRegistrationNumberFormControlErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("vehicleRegistrationNumber");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get makeMotorErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("make");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get lossCircumstancesFormControlErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("lossCircumstances");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get visibleDamageFormControlErrors() {
    const field = this.insuranceClaimForms
      ?.get("contractInfoForm")
      ?.get("visibleDamage");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }
}
