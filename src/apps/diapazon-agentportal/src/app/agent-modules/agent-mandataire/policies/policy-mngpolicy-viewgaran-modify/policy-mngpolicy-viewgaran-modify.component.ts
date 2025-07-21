import { Component } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewgaran-modify",
  templateUrl: "./policy-mngpolicy-viewgaran-modify.component.html",
  styleUrls: ["./policy-mngpolicy-viewgaran-modify.component.scss"],
})
export class PolicyMngpolicyViewgaranModifyComponent {
  hideRequired = true;
  myFormModifyFormula: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
  ) {
    this.handleFormModifyFormula();
  }

  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewgaranModifyComponent);
  }

  handleFormModifyFormula() {
    this.myFormModifyFormula = this.formBuilder.group({
      reasonFormControl: new FormControl("", [Validators.required]),
      RespFormControl: new FormControl(""),
      DefenseFormControl: new FormControl(""),
      IncenFormControl: new FormControl(""),
      AssurFormControl: new FormControl(""),
      AcessFormControl: new FormControl(""),
    });
  }
}
