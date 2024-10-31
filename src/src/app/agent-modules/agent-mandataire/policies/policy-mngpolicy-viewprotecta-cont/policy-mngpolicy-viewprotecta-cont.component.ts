import { Component } from "@angular/core";
import { FormBuilder, FormControl, FormGroup } from "@angular/forms";

@Component({
  selector: "app-policy-mngpolicy-viewprotecta-cont",
  templateUrl: "./policy-mngpolicy-viewprotecta-cont.component.html",
  styleUrls: ["./policy-mngpolicy-viewprotecta-cont.component.scss"],
})
export class PolicyMngpolicyViewprotectaContComponent {
  hideRequired = true;
  date: string;
  statusvalue = "";
  deathcapital: number;
  periodicity = "";
  newcontribution: number;
  status = true;
  deathmodify = true;
  modify = true;
  periodicitymodify = true;
  statusbind = "";
  periodicitybind = "";
  deathcapbind: number;
  contrbtnbind: number;

  fGViewProtectaContract: FormGroup;

  constructor(private formBuilder: FormBuilder) {
    this.handlefGViewProtectaContract();
  }

  btnModifyStatus(data: boolean) {
    this.status = !data;
  }

  btnModifyDeathCapital(data: boolean) {
    this.deathmodify = !data;
    this.modify = true;
    this.periodicitymodify = true;
  }

  btnModifyContribution(data: boolean) {
    this.modify = !data;
    this.deathmodify = true;
    this.periodicitymodify = true;
  }

  btnModifyPeriodicity(data: boolean) {
    this.periodicitymodify = !data;
    this.deathmodify = true;
    this.modify = true;
  }

  handlefGViewProtectaContract() {
    this.fGViewProtectaContract = this.formBuilder.group({
      numAmount: new FormControl(""),
      numNoOfContrbtn: new FormControl(""),
      numContractNum: new FormControl(""),
      txtProductName: new FormControl(""),
      txtStatus: new FormControl(""),
      txtOptionSubcribed: new FormControl(""),
      numDeathCapital: new FormControl(""),
      numAnnualPremium: new FormControl(""),
      numContribution: new FormControl(""),
      txtPeriodicity: new FormControl(""),
      dateDateofSubscription: new FormControl(""),
      numDurationofContract: new FormControl(""),
    });
  }
}
