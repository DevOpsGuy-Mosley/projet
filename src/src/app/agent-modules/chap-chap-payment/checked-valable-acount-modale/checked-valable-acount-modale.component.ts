import { EMAIL_ALLIANZ, CONTACT_ALLIANZ } from "&app/@shares/constants";
import { Component, OnInit } from "@angular/core";

@Component({
  selector: "app-checked-valable-acount-modale",
  templateUrl: "./checked-valable-acount-modale.component.html",
  styleUrls: ["./checked-valable-acount-modale.component.scss"],
})
export class CheckedValableAcountModaleComponent implements OnInit {
  emailAllianz = EMAIL_ALLIANZ;
  contactAllianz = CONTACT_ALLIANZ;
  constructor() {}

  ngOnInit(): void {}
}
