import { Component, OnInit } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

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

  constructor(public dialogRef: MatDialogRef<any>) {}

  OnCancel() {
    this.dialogRef.close(QuoteMngquoteShareComponent);
  }
}
