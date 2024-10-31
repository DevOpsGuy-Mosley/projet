import { Component } from "@angular/core";
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from "@angular/forms";
import { MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-viewcont-modify",
  templateUrl: "./policy-mngpolicy-viewcont-modify.component.html",
  styleUrls: ["./policy-mngpolicy-viewcont-modify.component.scss"],
})
export class PolicyMngpolicyViewcontModifyComponent {
  hideRequired = true;

  myFormModifyFormula: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    public dialogRef: MatDialogRef<unknown>,
  ) {
    this.handleFormModifyFormula();
  }

  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyViewcontModifyComponent);
  }

  handleFormModifyFormula() {
    this.myFormModifyFormula = this.formBuilder.group({
      reasonFormControl: new FormControl("", [Validators.required]),
      FormulaFormControl: new FormControl("", [Validators.required]),
      selectInsurer: new FormControl("", [Validators.required]),
    });
  }
}
