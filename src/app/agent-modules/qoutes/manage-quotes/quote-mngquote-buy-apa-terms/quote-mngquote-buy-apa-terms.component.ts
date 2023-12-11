import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-apa-terms",
  templateUrl: "./quote-mngquote-buy-apa-terms.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-terms.component.scss"],
})
export class QuoteMngquoteBuyApaTermsComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyApaTermsComponent);
  }
}
