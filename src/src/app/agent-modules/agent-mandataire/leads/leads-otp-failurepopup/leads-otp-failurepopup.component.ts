import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-leads-otp-failurepopup",
  templateUrl: "./leads-otp-failurepopup.component.html",
  styleUrls: ["./leads-otp-failurepopup.component.scss"],
})
export class LeadsOtpFailurepopupComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  onDone() {
    this.dialogRef.close(LeadsOtpFailurepopupComponent);
  }
}
