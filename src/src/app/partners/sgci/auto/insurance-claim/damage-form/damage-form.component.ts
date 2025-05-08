import { OcrService } from "&app/@core/services/ocr/ocr.service";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import {
  OcrDataDrivingLicenseInfo,
  OcrDataType,
} from "&app/@shares/models/ocr.model";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import {
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatOptionModule } from "@angular/material/core";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatSlideToggleModule } from "@angular/material/slide-toggle";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-damage-form",
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    CommonModule,
    MatStepperModule,

    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatSlideToggleModule,
    MatSelectModule,
    MatOptionModule,
    MatIconModule,
    MatToolbarModule,
    MatButtonModule,
    MatRadioModule,
  ],
  templateUrl: "./damage-form.component.html",
  styleUrl: "./damage-form.component.scss",
})
export class DamageFormComponent {
  @Input() insuranceClaimForms: FormGroup;

  drivingLicenceName = "Cliquez ici";

  isAnyoneHurt = false;
  isMadeObservation = false;
  isNoMadeObservation = false;
  isNoAnyoneHurt = false;

  constructor(
    private translationService: TranslationService,
    private ocrService: OcrService,
  ) {
    this.translationService.handleTranslation();
  }

  onAnyoneHurtChange(value: string) {
    console.log("value", value);
    this.isAnyoneHurt = value === "OUI";
    this.isNoAnyoneHurt = value === "NON";

    this.insuranceClaimForms?.get("damageForm").patchValue({
      hasAnyoneHurt: value,
    });
  }

  handleHasMadeObservation(value: string) {
    this.isMadeObservation = value === "Yes";
    this.isNoMadeObservation = value === "No";
    if (this.isMadeObservation) {
      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("policeStationName")
        ?.setValidators([Validators.required]);

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("policeStationName")
        ?.updateValueAndValidity();

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("pvReference")
        ?.setValidators([Validators.required]);

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("pvReference")
        ?.updateValueAndValidity();
      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("adverseInformation")
        ?.setValidators([Validators.required]);

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("adverseInformation")
        ?.updateValueAndValidity();
    } else {
      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("policeStationName")
        ?.removeValidators([Validators.required]);

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("policeStationName")
        ?.updateValueAndValidity();

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("pvReference")
        ?.removeValidators([Validators.required]);

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("pvReference")
        ?.updateValueAndValidity();
      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("adverseInformation")
        ?.removeValidators([Validators.required]);

      this.insuranceClaimForms
        ?.get("damageForm")
        ?.get("adverseInformation")
        ?.updateValueAndValidity();
    }

    this.insuranceClaimForms?.get("damageForm").patchValue({
      hasMadeObservation: value,
    });
  }

  get policeStationNameErrors() {
    const field = this.insuranceClaimForms
      ?.get("damageForm")
      ?.get("policeStationName");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get pvReferenceErrors() {
    const field = this.insuranceClaimForms
      ?.get("damageForm")
      ?.get("pvReference");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get adverseInformationErrors() {
    const field = this.insuranceClaimForms
      ?.get("damageForm")
      ?.get("adverseInformation");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get repairGarageErrors() {
    const field = this.insuranceClaimForms
      ?.get("damageForm")
      ?.get("repairGarage");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  async handleDownloadIDCard(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.drivingLicenceName = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];
      const ocrData = {
        customerID: 25408,
        emailID: "pkouadio@box.africa",
        filesUpload: tempfiles,
        ocrDataType: OcrDataType.DRIVING_LICENSE,
      };

      this.insuranceClaimForms?.get("damageForm").patchValue({
        uploadDrivingLicence: tempfiles,
      });

      this.ocrService
        .postOcrData<OcrDataDrivingLicenseInfo>(ocrData)
        .subscribe({
          next: (response) => {
            console.log("OcrDataDrivingLicenseInfo", response);
          },
          error: (err) => {
            console.log("ocrData err", err);
          },
        });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }
}
