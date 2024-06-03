import { PATH_QUOTES } from "&app/@core/utils";
import { Component } from "@angular/core";
import { MatLegacyDialogRef as MatDialogRef } from "@angular/material/legacy-dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-leads-otp-successpopup",
  templateUrl: "./leads-otp-successpopup.component.html",
  styleUrls: ["./leads-otp-successpopup.component.scss"],
})
export class LeadsOtpSuccesspopupComponent {
  constructor(
    public dialogRef: MatDialogRef<unknown>,
    private router: Router,
  ) {}

  onDone() {
    this.router.navigate([PATH_QUOTES.getQuote]);
    this.dialogRef.close(LeadsOtpSuccesspopupComponent);
  }
}
