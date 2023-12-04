import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-protecta-terms",
  templateUrl: "./quote-mngquote-buy-protecta-terms.component.html",
  styleUrls: ["./quote-mngquote-buy-protecta-terms.component.scss"],
})
export class QuoteMngquoteBuyProtectaTermsComponent {
  data: any;

  constructor(public dialogRef: MatDialogRef<any>) {
    this.data = [{}];
  }

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyProtectaTermsComponent);
  }
}
