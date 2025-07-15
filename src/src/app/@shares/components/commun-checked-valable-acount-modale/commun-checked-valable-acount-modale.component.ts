import { CONTACT_ALLIANZ, EMAIL_ALLIANZ } from "&app/@shares/constants";
import { Component } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatDialogRef } from "@angular/material/dialog";
import { MatIconModule } from "@angular/material/icon";
import { Router } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";

@Component({
  selector: "app-commun-checked-valable-acount-modale",
  standalone: true,
  imports: [MatIconModule, MatButtonModule, TranslateModule],
  templateUrl: "./commun-checked-valable-acount-modale.component.html",
  styleUrl: "./commun-checked-valable-acount-modale.component.scss",
})
export class CommunCheckedValableAcountModaleComponent {
  emailAllianz = EMAIL_ALLIANZ;
  contactAllianz = CONTACT_ALLIANZ;

  constructor(
    private router: Router,
    private dialogRef: MatDialogRef<CommunCheckedValableAcountModaleComponent>,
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
