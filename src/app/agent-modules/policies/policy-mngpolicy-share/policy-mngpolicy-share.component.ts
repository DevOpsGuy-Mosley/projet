import { Component, Inject, OnInit } from "@angular/core";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MAT_DIALOG_DATA, MatDialogRef } from "@angular/material/dialog";

@Component({
  selector: "app-policy-mngpolicy-share",
  templateUrl: "./policy-mngpolicy-share.component.html",
  styleUrls: ["./policy-mngpolicy-share.component.scss"],
})
export class PolicyMngpolicyShareComponent implements OnInit {
  hideRequired = true;
  policynumber: string;
  shareForms: FormGroup;

  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: { contractNumber: string },
  ) {
    this.handleShareForms();
  }

  ngOnInit() {
    this.policynumber = this.data.contractNumber;
  }

  OnCancel() {
    this.dialogRef.close(PolicyMngpolicyShareComponent);
  }

  handleShareForms() {
    this.shareForms = this.formBuilder.group({
      PayRecptFormControl: [""],
      fromdateFormControl: [""],
      TodateFormControl: [""],
      PolicyFormControl: [""],
      ClaimsormControl: [""],
      PayScheduleFormControl: [""],
      scheduleFormControl: [""],
    });
  }
}
