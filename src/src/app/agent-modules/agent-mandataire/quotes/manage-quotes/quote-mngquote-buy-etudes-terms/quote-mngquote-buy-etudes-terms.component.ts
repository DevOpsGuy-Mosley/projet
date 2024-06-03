import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-quote-mngquote-buy-etudes-terms",
  templateUrl: "./quote-mngquote-buy-etudes-terms.component.html",
  styleUrls: ["./quote-mngquote-buy-etudes-terms.component.scss"],
})
export class QuoteMngquoteBuyEtudesTermsComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyEtudesTermsComponent);
  }
}
