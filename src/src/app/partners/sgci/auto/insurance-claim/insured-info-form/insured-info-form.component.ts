import { SignaturePadStandAloneComponent } from "&app/@shares/components/signature-pad/SignaturePadStandAloneComponent";
import { CommonModule } from "@angular/common";
import { Component, Input, ViewChild } from "@angular/core";
import { FormGroup, FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-insured-info-form",
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    TranslateModule,
    CommonModule,

    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,

    SignaturePadStandAloneComponent,
  ],
  templateUrl: "./insured-info-form.component.html",
  styleUrl: "./insured-info-form.component.scss",
})
export class InsuredInfoFormComponent {
  @Input() insuranceClaimForms: FormGroup;

  @ViewChild("signature")
  signaturePad: SignaturePadStandAloneComponent;

  sign = false;
  signValue = "";

  signaturePadOptions = {
    canvasBackground: "#fff",
    canvasHeight: 400,
    canvasWidth: 500,
  };

  get insuredFullnameErrors() {
    const field = this.insuranceClaimForms
      ?.get("insuredInfoForm")
      ?.get("insuredFullname");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get whatsappPhoneNoErrors() {
    const field = this.insuranceClaimForms
      ?.get("insuredInfoForm")
      ?.get("whatsappPhoneNo");
    if (field?.errors && (field.touched || field.dirty)) {
      return "req_field";
    }
    return undefined;
  }

  get emailErrors(): string | undefined {
    const emailField = this.insuranceClaimForms?.get("insuredInfoForm.email");

    if (!emailField || !(emailField.touched || emailField.dirty)) {
      return undefined;
    }

    const { errors } = emailField;

    if (!errors) return undefined;

    if (errors["required"]) return "email_required";
    if (errors["email"]) return "emailvalide_warning";

    return undefined;
  }

  signPadDraw() {
    this.sign = true;
  }

  drawComplete(data: MouseEvent | Touch) {
    const quality = 0.9;
    const imageType = "image/jpeg";
    if (data) {
      this.signValue = this.signaturePad?.toDataURL(imageType, quality);
    } else {
      this.signValue = "";
    }
    this.insuranceClaimForms.get("insuredInfoForm").patchValue({
      sign: this.signValue,
    });
  }

  btnClearSign() {
    this.signaturePad.clear();
    this.sign = false;
  }
}
