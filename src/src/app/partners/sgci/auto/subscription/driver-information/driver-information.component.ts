import { TranslationService } from "&app/@core/utils/translation/translation.service";
import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import { FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatChipsModule } from "@angular/material/chips";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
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
  ],
  templateUrl: "./driver-information.component.html",
  styleUrl: "./driver-information.component.scss",
})
export class DriverInformationComponent {
  @Input() autoSubscriptionForms: FormGroup;
  @Output() handleUpdateSummaryForms = new EventEmitter<boolean>();

  usualdriver = true;
  maxDate = new Date();
  filename = "Sélectionnez le fichier";
  tempfiles: Files;

  constructor(private translationService: TranslationService) {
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

  handleUsualDriverSubmited() {
    this.handleUpdateSummaryForms.emit();
  }
}
