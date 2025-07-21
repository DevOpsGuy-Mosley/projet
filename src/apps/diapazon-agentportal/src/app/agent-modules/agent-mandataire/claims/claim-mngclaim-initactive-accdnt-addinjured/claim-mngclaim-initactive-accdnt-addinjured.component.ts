import { Component } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-claim-mngclaim-initactive-accdnt-addinjured",
  templateUrl: "./claim-mngclaim-initactive-accdnt-addinjured.component.html",
  styleUrls: ["./claim-mngclaim-initactive-accdnt-addinjured.component.scss"],
})
export class ClaimMngclaimInitactiveAccdntAddinjuredComponent {
  hideRequired = true;

  myFormAddInjuredDtls: FormGroup;
  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
  ) {
    this.handleFormAddInjuredDtls();
  }

  OnCancel() {
    this.dialogRef.close(ClaimMngclaimInitactiveAccdntAddinjuredComponent);
  }

  handleFormAddInjuredDtls() {
    this.myFormAddInjuredDtls = this.formBuilder.group({
      nameFormControl: new FormControl("", [Validators.required]),
      addressFormControl: new FormControl("", [Validators.required]),
    });
  }
}
