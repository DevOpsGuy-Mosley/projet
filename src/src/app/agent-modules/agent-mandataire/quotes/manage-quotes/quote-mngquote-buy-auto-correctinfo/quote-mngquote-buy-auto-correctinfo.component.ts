import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-quote-mngquote-buy-auto-correctinfo",
  templateUrl: "./quote-mngquote-buy-auto-correctinfo.component.html",
  styleUrls: ["./quote-mngquote-buy-auto-correctinfo.component.scss"],
})
export class QuoteMngquoteBuyAutoCorrectinfoComponent {
  constructor(public dialogRef: MatDialogRef<unknown>) {}

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyAutoCorrectinfoComponent);
  }
}
