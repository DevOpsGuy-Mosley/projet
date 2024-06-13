import { Component, EventEmitter, Output } from "@angular/core";

@Component({
  selector: "app-paymentfailed",
  templateUrl: "./paymentfailed.component.html",
  styleUrls: ["./paymentfailed.component.scss"],
})
export class PaymentfailedComponent {
  @Output() goBackEvent = new EventEmitter<boolean>();
  @Output() reTryEvent = new EventEmitter<boolean>();

  goBack() {
    this.goBackEvent.emit(true);
  }

  onRetry() {
    this.reTryEvent.emit(true);
  }
}
