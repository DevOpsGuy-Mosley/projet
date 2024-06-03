import { uploadFile } from "&app/@core/utils/upload-file";
import { Files } from "&app/agent-modules/models/subscriptionDS";
import { Component } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-policy-mngpolicy-viewvhcl-modify",
  templateUrl: "./policy-mngpolicy-viewvhcl-modify.component.html",
  styleUrls: ["./policy-mngpolicy-viewvhcl-modify.component.scss"],
})
export class PolicyMngpolicyViewvhclModifyComponent {
  filename = "Sélectionnez le fichier";
  file: Files;
  hideRequired = true;

  policyForms: FormGroup;

  constructor(private dialog: MatDialogRef<unknown>, private fb: FormBuilder) {
    this.handleForms();
  }

  onChange(event: Event) {
    const tempfile: Files = uploadFile(event);
    this.file = tempfile;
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
