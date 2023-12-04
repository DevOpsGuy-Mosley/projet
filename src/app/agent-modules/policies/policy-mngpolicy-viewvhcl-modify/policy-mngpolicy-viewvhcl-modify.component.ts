import { Component } from "@angular/core";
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
  constructor(private dialog: MatDialogRef<any>) {}

  onChange(event: any) {
    this.file = event.target.files[0];
    this.filename = this.file.name;
  }

  OnCancel() {
    this.dialog.close(PolicyMngpolicyViewvhclModifyComponent);
  }
}
