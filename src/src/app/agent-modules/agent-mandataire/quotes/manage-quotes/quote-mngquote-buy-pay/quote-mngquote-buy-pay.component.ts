import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-quote-mngquote-buy-pay",
  templateUrl: "./quote-mngquote-buy-pay.component.html",
  styleUrls: ["./quote-mngquote-buy-pay.component.scss"],
})
export class QuoteMngquoteBuyPayComponent {
  policyNumber = "2233";

  constructor(public dialogRef: MatDialogRef<unknown>) {}

  onDone() {
    this.dialogRef.close(QuoteMngquoteBuyPayComponent);
  }
}
