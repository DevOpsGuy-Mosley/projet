import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-dlg-common-payment-failerstatus",
  templateUrl: "./dlg-common-payment-failerstatus.component.html",
  styleUrls: ["./dlg-common-payment-failerstatus.component.scss"],
})
export class DlgCommonPaymentFailerstatusComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  onDone() {
    this.dialogRef.close(DlgCommonPaymentFailerstatusComponent);
  }
}
