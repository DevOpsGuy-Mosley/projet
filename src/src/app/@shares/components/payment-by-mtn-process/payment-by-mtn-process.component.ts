import { Component, EventEmitter, OnInit, Output } from "@angular/core";

@Component({
  selector: "app-payment-by-mtn-process",
  templateUrl: "./payment-by-mtn-process.component.html",
  styleUrls: ["./payment-by-mtn-process.component.scss"],
})
export class PaymentByMtnProcessComponent {
  @Output() goBackEvent = new EventEmitter<boolean>();

  goBack() {
    this.goBackEvent.emit(true);
  }
}
