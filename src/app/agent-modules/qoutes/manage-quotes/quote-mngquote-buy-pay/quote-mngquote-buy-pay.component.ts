import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-quote-mngquote-buy-pay",
  templateUrl: "./quote-mngquote-buy-pay.component.html",
  styleUrls: ["./quote-mngquote-buy-pay.component.scss"],
})
export class QuoteMngquoteBuyPayComponent {
  policyNumber = "2233";
  constructor(public dialogRef: MatDialogRef<any>) {}

  onDone() {
    this.dialogRef.close(QuoteMngquoteBuyPayComponent);
  }
}
