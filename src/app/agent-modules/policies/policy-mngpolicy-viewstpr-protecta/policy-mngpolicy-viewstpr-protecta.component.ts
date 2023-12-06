import { Component, ViewChild } from "@angular/core";
import { MatStepper } from "@angular/material/stepper";

@Component({
  selector: "app-policy-mngpolicy-viewstpr-protecta",
  templateUrl: "./policy-mngpolicy-viewstpr-protecta.component.html",
  styleUrls: ["./policy-mngpolicy-viewstpr-protecta.component.scss"],
})
export class PolicyMngpolicyViewstprProtectaComponent {
  @ViewChild("stepper") myStepper: MatStepper;

  selectedIndex = 0;
  benificiaryvalidation = false;
  selectbeneficiary = true;

  stepperIndexChange(event: number) {
    setTimeout(() => {
      this.myStepper.selectedIndex = event;
    }, 1);
  }
  BeneficiaryValidation(event: boolean) {
    this.benificiaryvalidation = event;
  }
  SelectBeneficiary(event: boolean) {
    this.selectbeneficiary = event;
  }
}
