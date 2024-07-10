import { EMAIL_ALLIANZ, CONTACT_ALLIANZ } from "&app/@shares/constants";
import { Component } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { Router } from "@angular/router";

@Component({
  selector: "app-checked-valable-acount-modale",
  templateUrl: "./checked-valable-acount-modale.component.html",
  styleUrls: ["./checked-valable-acount-modale.component.scss"],
})
export class CheckedValableAcountModaleComponent {
  emailAllianz = EMAIL_ALLIANZ;
  contactAllianz = CONTACT_ALLIANZ;

  constructor(
    private router: Router,
    private dialogRef: MatDialogRef<CheckedValableAcountModaleComponent>,
  ) {}

  reloadView() {
    this.router.navigate([this.router.url]).then(() => {
      window.location.reload();
    });
  }

  onclose() {
    this.dialogRef.close();
  }
}
