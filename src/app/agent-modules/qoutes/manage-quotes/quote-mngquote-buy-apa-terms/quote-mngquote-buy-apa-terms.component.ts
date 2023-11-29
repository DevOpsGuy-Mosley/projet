import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-apa-terms",
  templateUrl: "./quote-mngquote-buy-apa-terms.component.html",
  styleUrls: ["./quote-mngquote-buy-apa-terms.component.scss"],
})
export class QuoteMngquoteBuyApaTermsComponent {
  data: any;

  constructor(public dialogRef: MatDialogRef<any>) {
    this.data = [{}];
  }

  btnClose() {
    this.dialogRef.close(QuoteMngquoteBuyApaTermsComponent);
  }
}
