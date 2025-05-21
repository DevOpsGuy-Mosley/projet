import { ValidateDateOfBirthService } from "&app/@core/services/validateDateOfBirth-service";
import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import {
  MoloMoloInsuredForms,
  SubscriptionMoloMoloForms,
} from "&app/agent-modules/models/molo-molo.module";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, Input } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatOptionModule } from "@angular/material/core";
import { MatDatepickerModule } from "@angular/material/datepicker";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatSelectModule } from "@angular/material/select";
import { MatStepperModule } from "@angular/material/stepper";
import { MatToolbarModule } from "@angular/material/toolbar";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-molo-molo-insured-forms",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatToolbarModule,
    MatIconModule,
    TranslateModule,
    MatDatepickerModule,
    MatOptionModule,
    MatSelectModule,
    MatButtonModule,
    MatStepperModule,
  ],
  templateUrl: "./molo-molo-insured-forms.component.html",
  styleUrl: "./molo-molo-insured-forms.component.scss",
})
export class MoloMoloInsuredFormsComponent implements AfterViewInit {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;

  moloMoloInsuredForms: FormGroup<MoloMoloInsuredForms>;
  uploadIdDocumentName = "uploadIdDocument";

  constructor(public validateDateOfBirthService: ValidateDateOfBirthService) {}

  ngAfterViewInit(): void {
    this.moloMoloInsuredForms = this.subscriptionMoloMoloForms?.get(
      "moloMoloInsuredForms",
    ) as FormGroup<MoloMoloInsuredForms>;
  }

  get firstnameControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("firstname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_firstname_warning";
      }
    }
    return undefined;
  }

  get lastnameControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("lastname");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_lastname_warning";
      }
    }
    return undefined;
  }

  get birthdateControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("birthdate");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      }
    }
    return undefined;
  }

  get phoneNoFormControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("phone");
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

  get idCardTypeControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("idCardType");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  get idNumberControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("idNumber");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_number_warning";
      }
    }
    return undefined;
  }

  get genderControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("gender");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "req_field";
      }
    }
    return undefined;
  }

  get matrimonialstatusControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("matrimonialstatus");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "maritalstatus_warning";
      }
    }
    return undefined;
  }

  get addressControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("address");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "address_warning";
      }
    }
    return undefined;
  }

  get birthplaceControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("birthplace");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_place_warning";
      }
    }
    return undefined;
  }

  async handleUploadIdDocument(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.uploadIdDocumentName = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];

      this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms").setValue({
        ...this.subscriptionMoloMoloForms?.get("moloMoloInsuredForms").value,
        uploadIdDocument: tempfiles,
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }
}
