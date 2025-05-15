import { AutoMakeService } from "&app/@core/services/auto/auto-make.service";
import { OcrService } from "&app/@core/services/ocr/ocr.service";
import { handleAutocompletionFilteredOptions } from "&app/@core/utils/handle-autocompletion-filtered-options";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { DEFAULT_VEHICLE } from "&app/@shares/constants/qoutes";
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
import { Component, Input, OnInit, TrackByFunction } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatAutocompleteModule } from "@angular/material/autocomplete";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";
import { Observable, Subject } from "rxjs";
import { takeUntil } from "rxjs/operators";

@Component({
  selector: "app-vehicule-information",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatAutocompleteModule,
    MatToolbarModule,
    MatOptionModule,

    TranslateModule,
    MatButtonModule,
    MatStepperModule,
    MatIconModule,
  ],
  templateUrl: "./vehicule-information.component.html",
  styleUrl: "./vehicule-information.component.scss",
})
export class VehiculeInformationComponent implements OnInit {
  @Input() autoSubscriptionForms: FormGroup;

  getVechDetailsParam: AutoMakeDto = {
    custemerID: 0,
    type: 0,
  };

  scanVehicleRegistrationDoc = "Scanner la carte grise";

  vechDetails: VechDetails;
  vehicleDtls: Vehicle[] = [DEFAULT_VEHICLE];
  filteredOptions: Observable<Vehicle[]>;
  partnerCustomerProfile: PartnerCustomerProfile;

  hasVehiculeOcrData = false;

  private destroy$ = new Subject<void>();

  constructor(
    private translationService: TranslationService,
    private autoMakeService: AutoMakeService,
    private sgciAuthService: SgciAuthService,
    private ocrService: OcrService,
  ) {
    this.translationService.handleTranslation();
  }

  ngOnInit() {
    this.vehicleList();
    this.partnerCustomerProfile =
      this.sgciAuthService.getPartnerCustomerProfile();
    this.handleRegistrationDocument();
  }

  handleRegistrationDocument(): void {
    this.ocrService.registrationDocument$
      .pipe(takeUntil(this.destroy$))
      .subscribe((vehiculeOcrData) => {
        const hasData =
          !!vehiculeOcrData.regCertCarMark && !!vehiculeOcrData.regCertCarModel;

        this.hasVehiculeOcrData = hasData;

        if (hasData) {
          this.updateFormsData(vehiculeOcrData);
          this.autoSubscriptionForms?.get("vehicleInfoForms").patchValue({
            vehicleRegistrationDoc: vehiculeOcrData.filesUpload,
          });
        }
      });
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
    const makeAbstractControl = this.autoSubscriptionForms
      ?.get("vehicleInfoForms")
      ?.get("make");

    this.filteredOptions = handleAutocompletionFilteredOptions(
      makeAbstractControl,
      vehiculeDetails,
    );
  }

  vehiculeDetailsTrackBy: TrackByFunction<{ make: string; model: string[] }> = (
    _: any,

    payementMethod: { make: string },
  ) => payementMethod.make;

  get makeMotorErrors() {
    const field = this.autoSubscriptionForms
      ?.get("vehicleInfoForms")
      ?.get("ddnMake");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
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

      this.autoSubscriptionForms?.get("vehicleInfoForms").patchValue({
        vehicleRegistrationDoc: tempfiles,
      });

      this.ocrService
        .postOcrData<OcrDataVehicleRegistrationDoc>(ocrData)
        .subscribe({
          next: (response) => {
            this.updateFormsData(response.ocrDatas);
          },
          error: (err) => {
            console.log("ocrData err", err);
          },
        });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  updateFormsData(ocrDatas: OcrDataVehicle) {
    console.log("OcrDataVehicleRegistrationDoc", ocrDatas);
    this.autoSubscriptionForms?.get("vehicleInfoForms").patchValue({
      vehicleRegistrationDoc: ocrDatas,
      make: ocrDatas.regCertCarMark,
      model: ocrDatas.regCertCarModel,
      registrationNo: ocrDatas.regCertRegNumber ?? "",
    });
  }
}
