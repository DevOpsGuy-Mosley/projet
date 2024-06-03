import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-punctalpay-summary-validation",
  templateUrl: "./punctalpay-summary-validation.component.html",
  styleUrls: ["./punctalpay-summary-validation.component.scss"],
})
export class PunctalpaySummaryValidationComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(PunctalpaySummaryValidationComponent);
  }
}
