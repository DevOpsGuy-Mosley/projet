import { Component } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";

@Component({
  selector: "app-quote-mngquote-share",
  templateUrl: "./quote-mngquote-share.component.html",
  styleUrls: ["./quote-mngquote-share.component.scss"],
})
export class QuoteMngquoteShareComponent {
  hide: "";
  product: string;
  shareitem: string;

  myFormProduct = new FormGroup({
    emailFormControl: new FormControl("", [
      Validators.required,
      Validators.email,
    ]),
  });

  constructor(public dialogRef: MatDialogRef<unknown>) {}

  OnCancel() {
    this.dialogRef.close(QuoteMngquoteShareComponent);
  }
}
