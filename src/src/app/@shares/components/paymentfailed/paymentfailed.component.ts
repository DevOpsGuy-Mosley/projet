import { EMAIL_ALLIANZ, CONTACT_ALLIANZ } from "&app/@shares/constants";
import { Component, EventEmitter, Output } from "@angular/core";

@Component({
  selector: "app-paymentfailed",
  templateUrl: "./paymentfailed.component.html",
  styleUrls: ["./paymentfailed.component.scss"],
})
export class PaymentfailedComponent {
  @Output() goBackEvent = new EventEmitter<boolean>();
  @Output() reTryEvent = new EventEmitter<boolean>();

  emailAllianz = EMAIL_ALLIANZ;
  contactAllianz = CONTACT_ALLIANZ;

  goBack() {
    this.goBackEvent.emit(true);
  }

  onRetry() {
    this.reTryEvent.emit(true);
  }
}
