import { Component } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewvhcl-modify",
  templateUrl: "./policy-mngpolicy-viewvhcl-modify.component.html",
  styleUrls: ["./policy-mngpolicy-viewvhcl-modify.component.scss"],
})
export class PolicyMngpolicyViewvhclModifyComponent {
  filename = "Sélectionnez le fichier";
  file: File;
  hideRequired = true;

  policyForms: FormGroup;

  constructor(
    private dialog: MatDialogRef<unknown>,
    private fb: FormBuilder,
  ) {
    this.handleForms();
  }

  onChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.file = (target.files as FileList)[0];
    this.filename = this.file.name;
  }

  OnCancel() {
    this.dialog.close(PolicyMngpolicyViewvhclModifyComponent);
  }

  handleForms() {
    this.policyForms = this.fb.group({
      regdocFormControl: [""],
      reasonFormControl: [""],
      regnumFormControl: [""],
    });
  }
}
