import { uploadFileByAsync } from "&app/@core/utils/upload-file";
import { SubscriptionMoloMoloForms } from "&app/agent-modules/models/molo-molo.module";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, Output } from "@angular/core";
import {
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from "@angular/forms";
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
  selector: "app-molo-molo-beneficiary-forms",
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TranslateModule,
    MatRadioModule,
    MatChipsModule,
    MatButtonModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatSelectModule,
    MatOptionModule,
    MatToolbarModule,
    MatIconModule,
  ],
  templateUrl: "./molo-molo-beneficiary-forms.component.html",
  styleUrl: "./molo-molo-beneficiary-forms.component.scss",
})
export class MoloMoloBeneficiaryFormsComponent {
  @Input() subscriptionMoloMoloForms: FormGroup<SubscriptionMoloMoloForms>;
  @Output() handleSetSommaryFormsValues = new EventEmitter<boolean>();

  isOtherToSpecify = false;
  uploadIdDocumentName = "uploadIdDocument";

  onSpouseChildrenBornUnborn(value: string) {
    console.log("SpouseChildrenBornUnborn", value);
  }

  onChildrenBornUnborn(value: string) {
    console.log("ChildrenBornUnborn", value);
  }

  onSelectedBeneficiaryType(value: string) {
    console.log("OtherToSpecify", value);
    this.isOtherToSpecify = value === "OtherToSpecify";
    this.subscriptionMoloMoloForms?.get("beneficiaryForms").patchValue({
      beneficiaryType: value,
      firstnameBeneficiary: "",
      lastnameBeneficiary: "",
      birthdateBeneficiary: "",
      idCardTypeBeneficiary: "",
      idNumberBeneficiary: "",
      phoneBeneficiary: "",
      relationship: "",
      uploadIdDocumentBeneficiary: undefined,
    });

    const fields = [
      "firstnameBeneficiary",
      "lastnameBeneficiary",
      "birthdateBeneficiary",
      "idCardTypeBeneficiary",
      "idNumberBeneficiary",
      "phoneBeneficiary",
      "relationship",
      "uploadIdDocumentBeneficiary",
    ];

    const damageForm = this.subscriptionMoloMoloForms?.get(
      "beneficiaryForms",
    ) as FormGroup;

    fields.forEach((field) => {
      const control = damageForm.get(field);
      if (control) {
        control.clearValidators();
        if (this.isOtherToSpecify) {
          control.setValidators([Validators.required]);
        }
        control.updateValueAndValidity({ emitEvent: false }); // reduce cycles
      }
    });
  }

  get firstnameControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("beneficiaryForms")
      ?.get("firstnameBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_firstname_warning";
      }
    }
    return undefined;
  }

  get lastnameControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("beneficiaryForms")
      ?.get("lastnameBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "form_lastname_warning";
      }
    }
    return undefined;
  }

  get birthdateControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("beneficiaryForms")
      ?.get("birthdateBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "birth_date_warning";
      }
    }
    return undefined;
  }

  get idCardTypeControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("beneficiaryForms")
      ?.get("idCardTypeBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  get idNumberControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("beneficiaryForms")
      ?.get("idNumberBeneficiary");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_number_warning";
      }
    }
    return undefined;
  }

  get phoneNoFormControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("moloMoloInsuredForms")
      ?.get("phoneBeneficiary");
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

  get relationshipControlErrors() {
    const field = this.subscriptionMoloMoloForms
      ?.get("beneficiaryForms")
      ?.get("relationship");

    if (field?.errors && (field.touched || field.dirty)) {
      if (field?.errors?.["required"]) {
        return "id_card_type_warning";
      }
    }
    return undefined;
  }

  async handleUploadIdDocument(event: Event) {
    try {
      const tempfiles: Files = await uploadFileByAsync(event);
      this.uploadIdDocumentName = tempfiles.name;
      tempfiles.content = tempfiles.content.split(",")[1];

      this.subscriptionMoloMoloForms?.get("beneficiaryForms").setValue({
        ...this.subscriptionMoloMoloForms?.get("beneficiaryForms").value,
        uploadIdDocumentBeneficiary: tempfiles,
      });
    } catch (err) {
      console.error("File upload failed:", err);
    }
  }
  onGoToNext() {
    console.log("onGoToNext===>>");
    this.handleSetSommaryFormsValues.emit(true);
  }
}
