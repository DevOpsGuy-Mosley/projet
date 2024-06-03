import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-leads-uploadlead-failurepopup",
  templateUrl: "./leads-uploadlead-failurepopup.component.html",
  styleUrls: ["./leads-uploadlead-failurepopup.component.scss"],
})
export class LeadsUploadleadFailurepopupComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  onDone() {
    this.dialogRef.close(LeadsUploadleadFailurepopupComponent);
  }
}
