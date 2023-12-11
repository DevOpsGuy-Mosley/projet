import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-auto-terms",
  templateUrl: "./quote-mngquote-buy-auto-terms.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-terms.component.scss"],
})
export class QuoteMngquoteBuyAutoTermsComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyAutoTermsComponent);
  }
}
