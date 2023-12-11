import { DatePipe } from "@angular/common";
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
  shareValues = {
    payRecpt: "",
    fromdate: "",
    todate: "",
    policy: "",
    claimsorm: "",
    paySchedule: "",
    schedule: "",
  };

  isSubmitToContinue = false;

  constructor(
    private datepipe: DatePipe,
    private formBuilder: FormBuilder,
    @Inject(MAT_DIALOG_DATA) public data: { contractNumber: string },
    public dialogRef: MatDialogRef<unknown>,
  ) {
    this.handleShareForms();
  }

  ngOnInit() {
    this.policynumber = this.data.contractNumber;
  }

  OnCancel() {
    if (this.isSubmitToContinue) {
      this.isSubmitToContinue = false;
    } else {
      this.dialogRef.close(PolicyMngpolicyShareComponent);
    }
  }

  handleShareForms() {
    this.shareForms = this.formBuilder.group({
      PayRecptFormControl: [false],
      fromdateFormControl: [""],
      TodateFormControl: [""],
      PolicyFormControl: [false],
      ClaimsormControl: [false],
      PayScheduleFormControl: [false],
      scheduleFormControl: [""],
    });
  }

  onSubmited() {
    const {
      PayRecptFormControl,
      fromdateFormControl,
      TodateFormControl,
      PolicyFormControl,
      ClaimsormControl,
      PayScheduleFormControl,
      scheduleFormControl,
    } = this.shareForms.value;

    this.shareValues = {
      payRecpt: PayRecptFormControl ? "payment receipt" : "",
      fromdate: this.datepipe.transform(
        fromdateFormControl,
        "dd-MM-yyyy",
      ) as string,
      todate: this.datepipe.transform(
        TodateFormControl,
        "dd-MM-yyyy",
      ) as string,
      policy: PolicyFormControl ? "policy document" : "",
      claimsorm: ClaimsormControl ? "claim document" : "",
      paySchedule: PayScheduleFormControl ? "payment schedule" : "",
      schedule: scheduleFormControl,
    };
    console.log("shareValues", this.shareValues);
    this.isSubmitToContinue = true;
  }
  handlePrint() {
    console.log("handle print value");
  }
}
