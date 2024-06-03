import { PATH_PLOLICIES } from "&app/@core/utils";
import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-policy-mngpolicy-view-sucesspopup",
  templateUrl: "./policy-mngpolicy-view-sucesspopup.component.html",
  styleUrls: ["./policy-mngpolicy-view-sucesspopup.component.scss"],
})
export class PolicyMngpolicyViewSucesspopupComponent {
  constructor(public dialogRef: MatDialogRef<unknown>, public router: Router) {}

  onDone() {
    this.router.navigate([PATH_PLOLICIES.managePolicies]);
    this.dialogRef.close(PolicyMngpolicyViewSucesspopupComponent);
  }
}
