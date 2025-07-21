import { OcrService } from "&app/@core/services/ocr/ocr.service";
import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { uploadFile, uploadFileByAsync } from "&app/@core/utils/upload-file";
import {
  OcrDataDrivingLicenseInfo,
  OcrDataType,
} from "&app/@shares/models/ocr.model";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule } from "@angular/common";
import {
  Component,
  ElementRef,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-driver-information",
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatRadioModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatToolbarModule,
    MatChipsModule,
    MatButtonModule,
    MatStepperModule,
    MatIconModule,
  ],
  templateUrl: "./driver-information.component.html",
  styleUrl: "./driver-information.component.scss",
})
export class DriverInformationComponent {
  @Input() autoSubscriptionForms: FormGroup;
  @Output() handleUpdateSummaryForms = new EventEmitter<boolean>();

  showCameraPreview = false;
  @ViewChild("videoEl") videoEl!: ElementRef<HTMLVideoElement>;

  showQrScanner = false;

  usualdriver = true;
  maxDate = new Date();
  drivingLicenceName = "Scan_your_driving_license";
  filename = "upload_ID_photos";
  tempfiles: Files;

  constructor(
    private translationService: TranslationService,
    private ocrService: OcrService,
  ) {
    this.translationService.handleTranslation();
  }

  inpfileGreycard(event: Event) {
    const tempfiles: Files = uploadFile(event);

    this.tempfiles = tempfiles;
    this.filename = tempfiles.name;
    this.autoSubscriptionForms?.get("driverInfoForms")?.patchValue({
      uploadIdentityCard: tempfiles,
    });
  }

  handleDriverType(value: string) {
    const isDrivervalue = value === "Yes";

    if (isDrivervalue) {
      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceCategory")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceCategory")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceNo")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceNo")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("dateObtained")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("dateObtained")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("obtainedPlace")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("obtainedPlace")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.updateValueAndValidity();
    }
    if (!isDrivervalue) {
      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceCategory")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceCategory")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceNo")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("drivingLicenceNo")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("dateObtained")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("dateObtained")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("obtainedPlace")
        ?.removeValidators([Validators.required]);

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.get("obtainedPlace")
        ?.updateValueAndValidity();

      this.autoSubscriptionForms
        ?.get("driverInfoForms")
        ?.updateValueAndValidity();
    }
    this.usualdriver = isDrivervalue;
    this.autoSubscriptionForms?.get("driverInfoForms")?.patchValue({
      isUsualdriver: this.usualdriver,
    });
  }

  startQrScanner() {
    this.showQrScanner = true;
  }

  handleQrResult(result: string) {
    this.showQrScanner = false;

    // Example format: "Name: John Doe;ID:123456;DOB:1990-01-01"
    const data = Object.fromEntries(
      result.split(";").map((part) => part.split(":").map((v) => v.trim())),
    );
    console.log(data);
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

      const control = this.autoSubscriptionForms
        ?.get("driverInfoForms")
        .get("uploadIdentityCard");
      control.clearValidators();

      this.ocrService
        .postOcrData<OcrDataDrivingLicenseInfo>(ocrData)
        .subscribe({
          next: (response) => {
            this.updateDriverInfoFormsData(response);
          },
          error: (err) => {
            console.log("ocrData err", err);
          },
        });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  updateDriverInfoFormsData(
    ocrDataDrivingLicenseInfo: OcrDataDrivingLicenseInfo,
  ) {
    const ocrDatas = ocrDataDrivingLicenseInfo.ocrDatas;
    this.autoSubscriptionForms?.get("driverInfoForms")?.patchValue({
      drivingLicenceNo: ocrDatas.documentNumber,
      drivingLicenceCategory: ocrDatas.dlClass,
      address: ocrDatas.placeOfIssue,
      city: ocrDatas.issuingStateName,
      dateObtained: ocrDatas.dateOfIssue,
      obtainedPlace: "",
      drivingTitle: "",
      firstname: ocrDatas.surname,
      lastname: ocrDatas.givenNames,
    });
  }

  handleUsualDriverSubmited() {
    this.handleUpdateSummaryForms.emit();
  }
}
