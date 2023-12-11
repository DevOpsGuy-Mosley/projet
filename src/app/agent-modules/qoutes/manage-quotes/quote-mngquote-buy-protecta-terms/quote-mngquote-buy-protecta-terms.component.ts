import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-protecta-terms",
  templateUrl: "./quote-mngquote-buy-protecta-terms.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-terms.component.scss"],
})
export class QuoteMngquoteBuyProtectaTermsComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyProtectaTermsComponent);
  }
}
