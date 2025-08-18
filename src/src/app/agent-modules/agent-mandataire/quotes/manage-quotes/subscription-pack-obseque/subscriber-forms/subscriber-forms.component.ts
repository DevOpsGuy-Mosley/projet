// import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";
// import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { UploadFilesService } from "&app/@core/services/upload-files/upload-files.service";
import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { SubscriptionPackObsequeForms } from "&app/agent-modules/models/pack-obseque.module";
import { Files } from "&app/agent-modules/models/subscriptionDS";
// import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormGroup, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import {
  // DateAdapter,
  // MAT_DATE_LOCALE,
  MatOptionModule,
} from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-subscriber-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslateModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatSelectModule,
    MatOptionModule,
    MatDatepickerModule,
    MatButtonModule,
    MatStepperModule,
  ],
  templateUrl: "./subscriber-forms.component.html",
  styleUrl: "./subscriber-forms.component.scss",
})
export class SubscriberFormsComponent {
  @Input()
  subscriptionPackObsequeForms: FormGroup<SubscriptionPackObsequeForms>;

  uploadIdDocumentName = "download_docs";

  constructor(
    private uploadFilesService: UploadFilesService,
    public validateDateOfBirthService: ValidateDateOfBirthService,
  ) {
    // // public validateDateOfBirthService: ValidateDateOfBirthService,
    //  // @Inject(MAT_DATE_LOCALE) public _locale: string,
    // *// private dateAdapter: DateAdapter<Date>,
    // this._locale = "fr";
    // this.dateAdapter.setLocale(this._locale);
  }

  async handleUploadIdDocument(event: Event) {
    console.log("Upload ID Document triggered", event);

    try {
      const tempfiles: Files =
        await this.uploadFilesService.uploadFileByAsync(event);
      tempfiles.content = tempfiles.content.split(",")[1];
      this.uploadIdDocumentName = tempfiles.name;
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }

  get idCardTypeControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("identityDocType");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  get fullnameErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("subscriberFullname");

    if (field?.errors && (field.touched || field.dirty)) {
      return "fullname_warning_message";
    }

    return undefined;
  }

  get subscriberPartNumberErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("subscriberPartNumber");

    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }
  get profesionControlErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("subscriberProfesion");

    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }

    return undefined;
  }

  get subscriberPhoneErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("subscriberPhone");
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

  get dateOfBirthInsuredErrors() {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("subscriberDateOfBirth");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "date_of_birth_insured_warning_message";
      } else if (field?.errors?.["min"]) {
        return "pack_obseque_birth_date_insured_max_warning_message";
      } else if (field?.errors?.["max"]) {
        return "pack_obseque_birth_date_insured_min_warning_message";
      }
    }
    return undefined;
  }

  get subscriberEmailErrors(): string | undefined {
    const field = this.subscriptionPackObsequeForms
      ?.get("subscriberForms")
      ?.get("subscriberEmail");

    if (field?.errors) {
      if (field.errors.required && (field.touched || field.dirty)) {
        return "email_required";
      } else if (field.errors.email && (field.touched || field.dirty)) {
        return "emailvalide_warning";
      } else if (!field.touched || !field.dirty) {
        return "email_required";
      }
    }

    return undefined;
  }
}
