import { Component, EventEmitter, Output } from "@angular/core";

@Component({
  selector: "app-payment-bymoov-process",
  templateUrl: "./payment-bymoov-process.component.html",
  styleUrls: ["./payment-bymoov-process.component.scss"],
})
export class PaymentBymoovProcessComponent {
  @Output() goBackEvent = new EventEmitter<boolean>();

  goBack() {
    this.goBackEvent.emit(true);
  }
}
